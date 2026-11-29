# AI Translate Studio

A translation workspace by **Bakdaulet Begaliev**. Translate between English, Spanish, French, German, and Russian, adjust the tone, and reopen earlier versions.

![Translation desk interface preview](docs/translation-desk.webp)

## Try it immediately

Open `demo.html` in a modern browser. Select **Product update**, choose a language and tone, and press **Translate**. Open **History** to restore a saved version.

The standalone edition includes multilingual examples and works without an account or API key.

## Run the application

Use Node.js 22.14 or newer.

```bash
npm ci
npm run dev
```

Open the URL printed by Next.js, usually:

```text
http://localhost:3000
```

## Use LibreTranslate locally

LibreTranslate is the default provider and does not require a paid API key.

Install it:

```powershell
py -m pip install libretranslate
```

Start the translation service in the first terminal:

```powershell
libretranslate
```

Create `.env.local` in the project root:

```env
TRANSLATION_PROVIDER=libretranslate
LIBRETRANSLATE_URL=http://localhost:5000
```

Start the Next.js app in a second terminal:

```powershell
npm.cmd run dev
```

Open:

```text
http://localhost:3000
```

The interface should show **LibreTranslate mode**.

## Optional OpenAI provider

OpenAI can be used instead of LibreTranslate.

Create `.env.local` with:

```env
TRANSLATION_PROVIDER=openai
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4o-mini
```

Restart the Next.js server after changing the provider.

Never commit `.env.local` or publish an API key.

## What the desk supports

- Five languages with translation in both directions.
- Neutral, formal, and casual tone options.
- Side-by-side source and translation editors.
- Language swapping.
- Clipboard copy.
- Ctrl+Enter or Command+Enter to translate.
- Browser history with the latest 20 successful translations.
- Built-in example mode without an API key.
- Local LibreTranslate mode.
- Optional OpenAI mode.
- Clear error messages for provider failures, timeouts, and rate limits.

## Implementation

| File | Responsibility |
| --- | --- |
| `app/studio.tsx` | Editing, history, tone, and translation controls |
| `app/api/translate/route.ts` | JSON endpoint and provider selection |
| `lib/translate.mjs` | Request validation and provider integrations |
| `lib/catalog.mjs` | Supported languages, tones, and examples |
| `lib/examples.mjs` | Built-in example lookup |
| `scripts/build-demo.mjs` | Builds the offline demo file |

## Verify and build

```bash
npm test
npm run build
npm run typecheck
npm run build:demo
```

`npm test` checks the multilingual examples, request validation, and provider error handling.

`npm run build:demo` regenerates the standalone `demo.html` file.

Embedded library and font notices are included in `THIRD-PARTY-NOTICES.txt`.

## Project structure

The browser interface is built with React and Next.js. Translation requests are handled by the server route, so provider configuration stays outside the client bundle.

LibreTranslate can run locally without a paid API key. OpenAI requires an API key and may charge according to the API account usage.

## License

This project is provided for portfolio and educational use.
