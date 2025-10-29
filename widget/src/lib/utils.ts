import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { PopupWidgetConfig, WidgetController } from "../types";
import { FRONTEND_APP_URL } from "../constant";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function createIframeWidgetCore(
    config: PopupWidgetConfig,
    parentElement: HTMLElement,
    isInline: boolean
): WidgetController {
    const instanceId = `widget_${Math.random().toString(36).slice(2, 8)}`;
    const mode = isInline ? "inline" : "popup";
    const frameId = `naijatax-widget-iframe-${mode}`;

    let iframe = document.getElementById(frameId) as HTMLIFrameElement | null;

    if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.id = frameId;
        iframe.src = `${FRONTEND_APP_URL}?mode=${mode}&instanceId=${instanceId}&brandColor=${encodeURIComponent(
            config.brandColor || ""
        )}&appName=${encodeURIComponent(config.appName || "")}`;
        iframe.style.border = "none";
        iframe.style.transition = "all 0.3s ease-in-out";

        if (isInline) {
            Object.assign(iframe.style, {
                width: "100%",
                height: "100%",
                display: "block",
                backgroundColor: "#fff",
            });
        } else {
            Object.assign(iframe.style, {
                position: "fixed",
                bottom: "0",
                right: "0",
                zIndex: "9999",
                borderRadius: "12px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
                width: "0",
                height: "0",
                opacity: "0",
                overflow: "hidden",
                backgroundColor: "#fff",
                maxHeight: "90vh",
                maxWidth: "90vw",
                pointerEvents: "none",
            });
        }

        parentElement.appendChild(iframe);
    }

    // Handle window resize (for responsive popup)
    const isMobile = () => window.innerWidth < 768;

    const applyOpenStyles = () => {
        if (isInline) return;

        Object.assign(iframe!.style, {
            pointerEvents: "auto",
            opacity: "1",
        });

        if (isMobile()) {
            // 📱 Mobile: full-screen popup
            Object.assign(iframe!.style, {
                width: "100vw",
                height: "100vh",
                bottom: "0",
                right: "0",
                borderRadius: "0",
                boxShadow: "none",
            });
        } else {
            // 💻 Desktop: bottom-right floating chat style
            Object.assign(iframe!.style, {
                width: "400px",
                height: "70vh",
                bottom: "24px",
                right: "24px",
                borderRadius: "12px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
            });
        }
    };

    const applyCloseStyles = () => {
        if (isInline) return;
        Object.assign(iframe!.style, {
            width: "0",
            height: "0",
            opacity: "0",
            pointerEvents: "none",
        });
    };

    const messageHandler = (event: MessageEvent) => {
        if (!event.data?.type) return;
        if (event.data.instanceId !== instanceId) return; // ensure correct origin

        const { type, payload } = event.data;

        switch (type) {
            case "message":
                config.onMessage?.(payload);
                break;
            case "close":
                config.onClose?.();
                controller.close();
                break;
            case "error":
                config.onError?.(payload);
                break;
        }
    };

    window.addEventListener("message", messageHandler);

    const controller: WidgetController = {
        open: () => {
            iframe!.style.display = "block";
            applyOpenStyles();
        },
        close: () => applyCloseStyles(),
        destroy: () => {
            window.removeEventListener("message", messageHandler);
            iframe?.remove();
        },
        iframe: iframe!,
    };

    window.addEventListener("resize", () => {
        if (iframe!.style.opacity === "1") applyOpenStyles();
    });

    // Auto-open if configured
    if (config.autoOpen !== false) {
        requestAnimationFrame(() => {
            controller.open();
            config.beforeOpen?.();
        });
    }

    return controller;
}
