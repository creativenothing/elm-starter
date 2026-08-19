import "./style.css"
import { Elm } from "./Main.elm"

// Mount "Hello" Browser.{element,document} on #root
Elm.Main.init({
  node: document.getElementById("app"),
  flags: { initialMessage: "Hello, world!" },
})
