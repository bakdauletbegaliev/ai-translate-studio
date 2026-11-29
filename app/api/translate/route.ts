import { translate, TranslationError } from "@/lib/translate.mjs";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  let sameOrigin = !origin;
  if (origin) {
    try {
      const source = new URL(origin);
      sameOrigin =
        source.origin === new URL(request.url).origin ||
        source.host === request.headers.get("host");
    } catch {
      sameOrigin = false;
    }
  }
  if (!sameOrigin) {
    return Response.json(
      { error: "Use this studio to submit a translation." },
      { status: 403 },
    );
  }
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .startsWith("application/json")
  ) {
    return Response.json(
      { error: "Use the application/json content type." },
      { status: 415 },
    );
  }
  const body = await request.text();
  if (body.length > 32000)
    return Response.json(
      { error: "This request is too large." },
      { status: 413 },
    );
  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return Response.json({ error: "Send valid JSON." }, { status: 400 });
  }
  try {
    const result = await translate(input, {
      provider: process.env.TRANSLATION_PROVIDER || "openai",
      libreTranslateUrl:
        process.env.LIBRETRANSLATE_URL || "http://localhost:5000",
      apiKey: process.env.OPENAI_API_KEY,
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    });
    return Response.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof TranslationError)
      return Response.json({ error: error.message }, { status: error.status });
    return Response.json(
      { error: "Translation is temporarily unavailable." },
      { status: 500 },
    );
  }
}
