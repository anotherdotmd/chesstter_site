export async function onRequest(context) {
  const cf = context.request.cf || {};
  return new Response(JSON.stringify({ country: cf.country || null }), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
