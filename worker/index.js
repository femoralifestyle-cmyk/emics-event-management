export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    // Serve the static build. Unknown paths fall back to index.html (SPA).
    const response = await env.ASSETS.fetch(request)

    if (response.status === 404 && (request.method === 'GET' || request.method === 'HEAD')) {
      const index = new URL('/index.html', url)
      return env.ASSETS.fetch(new Request(index, request))
    }

    return response
  },
}
