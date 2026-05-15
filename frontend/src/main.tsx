
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import "./styles/index.css";

console.log('Main.tsx loaded');
console.log('Root element:', document.getElementById("root"));

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error('Root element not found');
}

console.log('About to render App');
createRoot(rootElement).render(<App />);
console.log('App rendered');
  