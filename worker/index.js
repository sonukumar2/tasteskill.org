// Serves the built Astro site from static assets and sends www to the apex domain.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.tasteskill.org') {
      url.hostname = 'tasteskill.org';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
