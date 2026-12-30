import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/inter-tight";
import App from "./App";
import "./design-system.css";
import "./styles.css";

const root = document.getElementById("root")!;
// Built pages arrive with their content; the dev server starts empty.
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
