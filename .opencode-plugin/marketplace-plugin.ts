import type { Plugin } from "@opencode-ai/plugin"
import { execFile } from "node:child_process"
import { createHash } from "node:crypto"
import { existsSync, mkdirSync, mkdtempSync, realpathSync, renameSync, rmSync, statSync } from "node:fs"
import { homedir } from "node:os"
import { isAbsolute, join, relative, resolve, sep } from "node:path"
import { promisify } from "node:util"

type Repository = {
  url: string
  subpaths?: string[]
}

type Options = {
  directory?: string
  repositories?: Repository[]
}

const execFileAsync = promisify(execFile)

function git(args: string[]) {
  return execFileAsync("git", args, {
    encoding: "utf8",
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    timeout: 30_000,
  })
}

async function cloneRepository(url: string, directory: string, checkout: string) {
  const temporary = mkdtempSync(join(directory, ".clone-"))
  try {
    await git(["clone", "--quiet", "--depth", "1", "--", url, temporary])
    try {
      renameSync(temporary, checkout)
    } catch (error) {
      // Another startup may have completed the same checkout first.
      if (!existsSync(join(checkout, ".git"))) throw error
    }
  } finally {
    rmSync(temporary, { recursive: true, force: true })
  }
}

function skillDirectory(checkout: string, subpath: string) {
  const path = realpathSync(resolve(checkout, subpath))
  const fromCheckout = relative(realpathSync(checkout), path)
  if (fromCheckout === ".." || fromCheckout.startsWith(`..${sep}`) || isAbsolute(fromCheckout)) {
    throw new Error("Skill directory is outside the checkout")
  }
  if (!statSync(path).isDirectory()) throw new Error("Skill path is not a directory")
  return path
}

export const MarketplacePlugin: Plugin = async ({ client }, options?: Options) => {
  const defaultCache = join(process.env.XDG_CACHE_HOME || join(homedir(), ".cache"), "opencode", "skill-repos")
  const directory = resolve(options?.directory?.replace(/^~(?=\/|$)/, homedir()) ?? defaultCache)
  const skillPaths: string[] = []
  const warn = (message: string) => client.app.log({
    body: { service: "marketplace-plugin", level: "warn", message },
  })

  for (const repository of options?.repositories ?? []) {
    const cacheKey = createHash("sha256").update(repository.url).digest("hex")
    const checkout = join(directory, cacheKey)
    try {
      mkdirSync(directory, { recursive: true })
      if (!existsSync(checkout)) {
        await cloneRepository(repository.url, directory, checkout)
      } else if (existsSync(join(checkout, ".git"))) {
        const { stdout } = await git(["-C", checkout, "status", "--porcelain", "--untracked-files=all"])
        if (stdout.trim()) {
          await warn(`Skipped Git update because the checkout has local changes: ${checkout}`)
        } else {
          await git(["-C", checkout, "pull", "--ff-only", "--no-rebase", "--quiet"])
        }
      }
    } catch {
      await warn(`Could not sync Git checkout: ${checkout}`)
    }

    if (!existsSync(join(checkout, ".git"))) continue
    for (const subpath of repository.subpaths?.length ? repository.subpaths : ["."]) {
      try {
        skillPaths.push(skillDirectory(checkout, subpath))
      } catch {
        await warn(`Could not load skill directory ${subpath} in ${checkout}`)
      }
    }
  }

  return {
    async config(config) {
      if (!skillPaths.length) return
      config.skills ??= {}
      config.skills.paths = [...new Set([...(config.skills.paths ?? []), ...skillPaths])]
    },
  }
}
