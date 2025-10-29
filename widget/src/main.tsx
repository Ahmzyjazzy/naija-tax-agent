import { render } from "preact";
import { App } from "./app";
import "./index.css";

// Only mount dev App, not widget directly
if (document.getElementById("app")) {
    render(<App />, document.getElementById("app")!);
}