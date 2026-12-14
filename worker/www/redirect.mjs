// The apex serves its own assets directly. Only the www hostname belongs here.
export default {
  fetch(request, env) {
    const url = new URL(request.url)
    if (url.hostname !== 'www.extracompass.com') return new Response(null, { status: 404 })

    // Keep the origin fixed even if the path begins with two slashes.
    const destination = 'https://extracompass.com' + url.pathname + url.search
    const permanent = env.REDIRECT_STATUS === '301'
    return new Response(null, {
      status: permanent ? 301 : 302,
      headers: {
        Location: destination,
        'Cache-Control': permanent ? 'public, max-age=3600' : 'no-store',
      },
    })
  },
}
