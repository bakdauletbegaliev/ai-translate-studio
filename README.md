# AI Translate Studio

A translation workspace by **Bakdaulet Begaliev**. Translate between English, Spanish, French, German, and Russian, choose a tone, and revisit earlier translations.

**Live demo:** https://ai-translate-studio-vs9f.vercel.app/  
**Source code:** https://github.com/bakdauletbegaliev/ai-translate-studio

![Translation desk interface preview](docs/translation-desk.webp)

## Try the project

Open the live demo to explore the interface. The built-in examples let you try language and tone controls without an account or API key. Live translation of your own text requires a translation provider configured on the server.

You can also open `demo.html` in a modern browser. This standalone version contains multilingual examples and works offline.

## Run locally

Use Node.js 22.14 or newer:

```bash
npm ci
npm run dev
```

Open http://localhost:3000 or the address printed by Next.js.

On Windows PowerShell, use `npm.cmd` if PowerShell blocks `npm.ps1`:

```powershell
npm.cmd ci
npm.cmd run dev
```

## Translate your own text with LibreTranslate

LibreTranslate can run locally without a paid API key. Install it using a Python installation that has `pip`:

```powershell
py -m pip install libretranslate
```

Start LibreTranslate in one terminal. If `libretranslate` is available on your PATH, run:

```powershell
libretranslate
```

If Windows cannot find that command, run `libretranslate.exe` from your Python installation's `Scripts` directory.

Create `.env.local` in the project root:

```env
TRANSLATION_PROVIDER=libretranslate
LIBRETRANSLATE_URL=http://localhost:5000
```

Start the Next.js app in a second terminal:

```powershell
npm.cmd run dev
```

Open http://localhost:3000. The interface should show **LibreTranslate mode**.

`localhost:5000` works only when LibreTranslate runs on the same computer as the Next.js server. A Vercel deployment needs a publicly accessible LibreTranslate service URL.

## Optional OpenAI provider

To use OpenAI instead, set these values in `.env.local`:

```env
TRANSLATION_PROVIDER=openai
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4o-mini
```

Restart the Next.js server after changing providers. OpenAI API usage may be billed. Never commit `.env.local` or an API key.

## Features

- Translation between five languages.
- Neutral, formal, and casual tone controls.
- Side-by-side source and result panels.
- Language swapping, clipboard copy, and keyboard shortcut support.
- Browser history for the latest 20 successful translations.
- Built-in examples that work without an API key.
- Server-side integrations for LibreTranslate and optional OpenAI.

## Implementation

| File | Responsibility |
| --- | --- |
| `app/studio.tsx` | Editor, history, tone, and translation controls |
| `app/api/translate/route.ts` | Translation endpoint |
| `lib/translate.mjs` | Validation and translation provider integrations |
| `lib/catalog.mjs` and `lib/examples.mjs` | Languages and built-in examples |
| `scripts/build-demo.mjs` | Offline demo build |

## Verify

```bash
npm test
npm run build
npm run typecheck
npm run build:demo
```

`npm run build:demo` regenerates `demo.html`. Third-party library and font notices are in `THIRD-PARTY-NOTICES.txt`.
