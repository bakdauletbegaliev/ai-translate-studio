import Studio from "./studio";

export const dynamic = "force-dynamic";
export default function Page() {
  const provider = process.env.TRANSLATION_PROVIDER || (process.env.OPENAI_API_KEY ? "openai" : "examples");
  return (
    <Studio
      mode={
        provider === "examples"
          ? "examples"
          : provider === "libretranslate"
            ? "libretranslate"
            : "openai"
      }
    />
  );
}
