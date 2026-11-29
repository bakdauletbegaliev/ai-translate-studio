# AI Translate Studio

A translation workspace by **Bakdaulet Begaliev**. Translate between English, Spanish, French, German, and Russian, adjust the tone, and reopen earlier versions.

![Translation desk interface preview](docs/translation-desk.webp)

## Try it immediately

Extract the archive and open **demo.html** in a modern browser. Select **Product update**, choose a language and tone, and press **Translate**. Open **History** to restore a saved version. The standalone edition includes three hand-written multilingual examples and needs no account or network connection.

## Run the application

Use Node.js 22.14 or newer and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js. The usual address is `http://localhost:3000`. To use port 3001 alongside the portfolio, run `npm run dev -- --port 3001`.

## Translate your own text with OpenAI

1. In the project root, copy `.env.example` to `.env.local`.
2. Set `OPENAI_API_KEY` to a key with access to the OpenAI API. Set `OPENAI_MODEL` if a different Chat Completions model is needed. The default is `gpt-4o-mini`.
3. Restart the Next.js server. The mode indicator changes to **OpenAI mode**. Enter a passage of up to 4,000 characters and choose **Translate**.

The live route sends the entered text and language instructions to OpenAI. The key is read only on the server. Usage is billed to the API account. The included standalone HTML always uses the local examples.

## What the desk supports

- Five languages, both translation directions, and neutral, formal, or casual wording.
- A side-by-side editor, language swap, clipboard copy, and Ctrl+Enter or Command+Enter from the source field.
- The latest 20 successful translations in browser storage. Selecting one restores its text, language pair, and tone. **History → Clear history** removes local entries.
- A visible explanation when example mode receives a custom passage. Provider timeouts, usage limits, and incomplete responses have dedicated error messages.

## Implementation

| File                                     | Responsibility                                          |
| ---------------------------------------- | ------------------------------------------------------- |
| `app/studio.tsx`                         | Editing, history, tone, and translation controls        |
| `app/api/translate/route.ts`             | JSON endpoint and request handling                      |
| `lib/translate.mjs`                      | Request validation and server-side provider integration |
| `lib/catalog.mjs` and `lib/examples.mjs` | Multilingual sample data and lookup                     |
| `scripts/build-demo.mjs`                 | Bundles the same React interface into an offline file   |

## Verify and build

```sh
npm test
npm run build
npm run typecheck
npm start
```

`npm test` runs the example corpus, request validation, and simulated provider responses, including timeout and quota cases. `npm run build:demo` regenerates `demo.html`. Embedded library and font notices are in `THIRD-PARTY-NOTICES.txt`.

The server edition is intended for local use or a private deployment. Protect a publicly reachable live translation endpoint with authentication and a per-user usage budget before connecting a paid key.
