import { createInterface } from 'node:readline'

const name = process.env.HELLO_NAME?.trim()
if (!name) {
  console.error('greeting: set HELLO_NAME in the MCP configuration or client environment')
  process.exit(1)
}

const serverInfo = { name: 'greeting', version: '0.1.1' }
const capabilities = { tools: {} }
const greet = {
  name: 'greet',
  description: 'Returns a greeting for the name configured when the server was started.',
  inputSchema: { type: 'object', additionalProperties: false },
}

const currentVersion = '2026-07-28'
const handshakeVersions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']
let handshakeVersion

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function errorResponse(id, code, message, data) {
  return { jsonrpc: '2.0', id, error: { code, message, data } }
}

function handleRequest(request) {
  const { id, method, params } = request ?? {}
  const validId = typeof id === 'string' || Number.isInteger(id)
  if (request?.jsonrpc !== '2.0' || typeof method !== 'string' || (id !== undefined && !validId)) {
    return errorResponse(validId ? id : null, -32600, 'Invalid request')
  }
  if (id === undefined) return
  if (params !== undefined && !isObject(params)) {
    return errorResponse(id, -32602, 'Expected params to be an object')
  }

  const metadata = params?._meta
  const requestedVersion = metadata?.['io.modelcontextprotocol/protocolVersion']
  const usesPerRequestVersion = method === 'server/discover' || requestedVersion !== undefined
  if (usesPerRequestVersion) {
    if (typeof requestedVersion !== 'string' || !isObject(metadata?.['io.modelcontextprotocol/clientCapabilities'])) {
      return errorResponse(id, -32602, 'Expected protocolVersion and clientCapabilities in params._meta')
    }
    if (requestedVersion !== currentVersion) {
      return errorResponse(id, -32022, 'Unsupported protocol version', {
        supported: [currentVersion, ...handshakeVersions],
        requested: requestedVersion,
      })
    }
  }

  const result = dispatch(id, method, params, usesPerRequestVersion)
  if ('error' in result) return result

  const cacheable = method === 'server/discover' || method === 'tools/list'
  return {
    jsonrpc: '2.0',
    id,
    result: usesPerRequestVersion ? {
      resultType: 'complete',
      ...result,
      ...(cacheable ? { ttlMs: 0, cacheScope: 'private' } : {}),
      _meta: { 'io.modelcontextprotocol/serverInfo': serverInfo },
    } : result,
  }
}

function dispatch(id, method, params, usesPerRequestVersion) {
  switch (method) {
    case 'initialize':
      if (usesPerRequestVersion || typeof params?.protocolVersion !== 'string') {
        return errorResponse(id, -32602, 'Expected a handshake protocol version')
      }
      handshakeVersion = handshakeVersions.includes(params.protocolVersion)
        ? params.protocolVersion
        : handshakeVersions[0]
      return { protocolVersion: handshakeVersion, capabilities, serverInfo }
    case 'server/discover':
      return { supportedVersions: [currentVersion], capabilities }
    case 'ping':
      return {}
    case 'tools/list':
      return { tools: [greet] }
    case 'tools/call': {
      if (params?.name !== greet.name) return errorResponse(id, -32602, 'Unknown tool')
      const args = params.arguments
      if (args !== undefined && !isObject(args)) {
        return errorResponse(id, -32602, 'Expected arguments to be an object')
      }
      if (args && Object.keys(args).length > 0) {
        return { isError: true, content: [{ type: 'text', text: 'greet takes no arguments' }] }
      }
      return { content: [{ type: 'text', text: `Hello, ${name}!` }] }
    }
    default:
      return errorResponse(id, -32601, 'Method not found')
  }
}

// The client passes one JSON-RPC message per line. Keep stdout for replies.
const input = createInterface({ input: process.stdin, crlfDelay: Infinity })
for await (const line of input) {
  let request
  try {
    request = JSON.parse(line)
  } catch {
    console.log(JSON.stringify(errorResponse(null, -32700, 'Parse error')))
    continue
  }

  if (handshakeVersion === '2025-03-26' && Array.isArray(request) && request.length > 0) {
    const replies = request.map(handleRequest).filter(Boolean)
    if (replies.length > 0) console.log(JSON.stringify(replies))
    continue
  }

  const reply = handleRequest(request)
  if (reply) console.log(JSON.stringify(reply))
}
