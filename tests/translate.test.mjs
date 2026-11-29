import { test } from "node:test";
import assert from "node:assert/strict";
import { languages, samples, tones } from "../lib/catalog.mjs";
import { translate, TranslationError } from "../lib/translate.mjs";

const request = {
  text: samples[0].lines.en[0],
  from: "en",
  to: "es",
  tone: "Neutral",
};

test("each example translates between every supported pair in all tones", async () => {
  for (const sample of samples) {
    for (const from of Object.keys(languages)) {
      for (const to of Object.keys(languages).filter((code) => code !== from)) {
        for (const [index, tone] of tones.entries()) {
          const result = await translate({
            text: sample.lines[from][index],
            from,
            to,
            tone,
          });
          assert.deepEqual(result, {
            translation: sample.lines[to][index],
            mode: "examples",
          });
        }
      }
    }
  }
});

test("rejects invalid selections, lengths, malformed inputs, and unsupported demo passages", async () => {
  for (const input of [
    null,
    [],
    {},
    { ...request, text: " " },
    { ...request, from: "toString" },
    { ...request, to: "en" },
    { ...request, tone: "Loud" },
    { ...request, text: "a".repeat(4001) },
  ]) {
    await assert.rejects(
      translate(input),
      (e) => e instanceof TranslationError && e.status === 400,
    );
  }
  await assert.rejects(
    translate({ ...request, text: "A custom sentence." }),
    (e) => e.status === 422,
  );
});

test("live mode sends the chosen languages, tone, and user text to the provider", async () => {
  const original = "A custom sentence with {productName}.";
  const fetchImpl = async (url, options) => {
    assert.equal(url, "https://api.openai.com/v1/chat/completions");
    const body = JSON.parse(options.body);
    assert.equal(body.model, "test-model");
    assert.match(
      body.messages[0].content,
      /English to French in a formal tone/,
    );
    assert.equal(body.messages[1].content, original);
    assert.equal(options.headers.Authorization, "Bearer test-credential");
    return Response.json({
      choices: [
        {
          finish_reason: "stop",
          message: { content: "Une phrase avec {productName}." },
        },
      ],
    });
  };
  assert.deepEqual(
    await translate(
      { ...request, text: original, to: "fr", tone: "Formal" },
      { apiKey: "test-credential", model: "test-model", fetchImpl },
    ),
    { translation: "Une phrase avec {productName}.", mode: "openai" },
  );
});

test("reports upstream limits, unavailability, timeouts, and truncated output", async () => {
  for (const [fetchImpl, status] of [
    [async () => new Response(null, { status: 429 }), 429],
    [async () => new Response(null, { status: 401 }), 502],
    [async () => new Response(null, { status: 500 }), 502],
    [
      async () => {
        throw new TypeError("Network error");
      },
      502,
    ],
    [
      async () => {
        throw new DOMException("Timeout", "TimeoutError");
      },
      504,
    ],
    [
      async () =>
        Response.json({
          choices: [
            { finish_reason: "length", message: { content: "partial" } },
          ],
        }),
      502,
    ],
  ])
    await assert.rejects(
      translate(request, { apiKey: "test-credential", fetchImpl }),
      (e) => e instanceof TranslationError && e.status === status,
    );
});
