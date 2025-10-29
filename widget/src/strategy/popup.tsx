import { createIframeWidgetCore } from "../lib/utils";
import type { PopupWidgetConfig } from "../types";

export default function mountPopup(config: PopupWidgetConfig) {
    // The parent element is the document body
    return createIframeWidgetCore(config, document.body, false);
}