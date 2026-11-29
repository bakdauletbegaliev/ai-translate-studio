import { createRoot } from "react-dom/client";
import Studio from "../app/studio";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "../app/studio.css";

createRoot(document.getElementById("root")!).render(<Studio mode="examples" />);
