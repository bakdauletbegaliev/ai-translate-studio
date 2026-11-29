import type { Metadata } from "next";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./studio.css";

export const metadata: Metadata = {
  title: "AI Translate Studio",
  description:
    "A translation desk for product copy, engineering notes, and team handoffs.",
};
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
