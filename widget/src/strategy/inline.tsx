import { createIframeWidgetCore } from "../lib/utils";
import type { InlineWidgetConfig } from "../types";

export default function mountInline(config: InlineWidgetConfig) {
    const container = document.getElementById(config.containerId);
    if (!container) {
        console.error(`Container with id '${config.containerId}' not found`);
        return;
    }

    // Clear any existing content in the container
    if (container.children.length > 0) {
        container.innerHTML = '';
    }

    // Call the reusable core function
    const controller = createIframeWidgetCore(config, container, true);

    // Enhance the controller's destroy to clear the container content
    const originalDestroy = controller.destroy;
    controller.destroy = () => {
        originalDestroy(); // Run core cleanup (removes iframe, listener)
        container.innerHTML = ''; // Ensure container is empty after destruction
    };

    return controller;
}