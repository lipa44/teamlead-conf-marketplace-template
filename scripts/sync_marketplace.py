#!/usr/bin/env python3
"""Regenerate marketplace catalogs from the starter's plugin manifests."""

import argparse
import json
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
NATIVE_MANIFESTS = (
    ".claude-plugin/plugin.json",
    ".codex-plugin/plugin.json",
    ".cursor-plugin/plugin.json",
    ".github/plugin/plugin.json",
)
IDENTITY_FIELDS = ("name", "version", "description")
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")


def load_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def require(condition, message):
    if not condition:
        raise ValueError(message)


def validate_skills(plugin_dir):
    skills_dir = plugin_dir / "skills"
    skills = sorted(path.parent for path in skills_dir.glob("*/SKILL.md") if path.is_file())
    require(skills, f"{skills_dir}: add at least one skill with a SKILL.md file")
    for skill in skills:
        require(SLUG.fullmatch(skill.name) and len(skill.name) <= 64,
                f"{skill}: invalid skill name")


def load_plugin(plugin_dir):
    primary = load_json(plugin_dir / NATIVE_MANIFESTS[0])
    identity = {field: primary[field] for field in IDENTITY_FIELDS}
    name = identity["name"]
    require(name == plugin_dir.name and SLUG.fullmatch(name) and len(name) <= 64,
            f"{plugin_dir}: plugin name must match the directory")
    for manifest_path in NATIVE_MANIFESTS[1:]:
        manifest = load_json(plugin_dir / manifest_path)
        require(all(manifest.get(field) == value for field, value in identity.items()),
                f"{plugin_dir / manifest_path}: name, version or description differs")
    display_name = load_json(plugin_dir / ".codex-plugin/plugin.json").get(
        "interface", {}
    ).get("displayName", name)
    validate_skills(plugin_dir)
    return identity, display_name


def build_catalogs(settings, plugins):
    name = settings["name"]
    require(SLUG.fullmatch(name) and len(name) <= 64, "Invalid marketplace name")
    owner = {"name": settings["owner"]}
    description = settings["description"]
    kimi_sources = settings.get("kimiSources", {})
    identities = {identity["name"]: identity for identity, _ in plugins}
    require(set(kimi_sources) <= identities.keys(),
            "A kimiSources entry refers to an unknown plugin")
    kimi_manifest = load_json(ROOT / "kimi.plugin.json")
    kimi_package = kimi_manifest["name"]
    require(kimi_package in kimi_sources, "The root Kimi package needs an entry in kimiSources")
    require(all(kimi_manifest.get(field) == value for field, value in identities[kimi_package].items()),
            "kimi.plugin.json: name, version or description differs from the plugin manifests")

    codex = {"name": name, "interface": {"displayName": settings["displayName"]}, "plugins": []}
    claude = {"name": name, "owner": owner, "metadata": {"description": description}, "plugins": []}
    cursor = {"name": name, "owner": owner, "metadata": {"description": description}, "plugins": []}
    kimi = {"version": "2", "plugins": []}

    for identity, display_name in plugins:
        plugin_name = identity["name"]
        directory = f"plugins/{plugin_name}"
        codex["plugins"].append({
            "name": plugin_name,
            "source": {"source": "local", "path": f"./{directory}"},
            "policy": {"installation": "AVAILABLE"},
        })
        claude["plugins"].append({**identity, "source": f"./{directory}"})
        cursor["plugins"].append({
            "name": plugin_name,
            "description": identity["description"],
            "source": directory,
        })
        if plugin_name in kimi_sources:
            kimi["plugins"].append({
                "id": plugin_name,
                "displayName": display_name,
                "version": identity["version"],
                "description": identity["description"],
                "source": kimi_sources[plugin_name],
            })

    return {
        ".agents/plugins/marketplace.json": codex,
        ".claude-plugin/marketplace.json": claude,
        ".cursor-plugin/marketplace.json": cursor,
        ".kimi-plugin/marketplace.json": kimi,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Validate without changing files")
    args = parser.parse_args()
    settings = load_json(ROOT / "marketplace.config.json")["marketplace"]
    plugins = [load_plugin(path) for path in sorted((ROOT / "plugins").iterdir()) if path.is_dir()]
    require(plugins, "Add at least one package under plugins/")
    stale = []
    for path, catalog in build_catalogs(settings, plugins).items():
        target = ROOT / path
        content = json.dumps(catalog, indent=2, ensure_ascii=False) + "\n"
        if target.is_file() and target.read_text(encoding="utf-8") == content:
            continue
        if args.check:
            stale.append(path)
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(content, encoding="utf-8")
    require(not stale, "Run python3 scripts/sync_marketplace.py to regenerate: " + ", ".join(stale))
    print("Marketplace catalogs are in sync.")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError) as error:
        raise SystemExit(str(error))
