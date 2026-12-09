import './mercury-bridge'
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import "./global.css"
import "./reference-fonts.css"
import "./typography.css"
import "./interaction.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
