import { useEffect } from "preact/hooks";
import NaijaTaxWidgetSDK from "./widget";

export function App() {
  useEffect(() => {
    // Example 1: mount inline widget automatically on page load
    NaijaTaxWidgetSDK.renderInline({
      containerId: "inline-widget-container",
      brandColor: "#4F46E5",
      onMessage: (data) => console.log("Inline Meessages", data),
      onClose: () => console.log("Inline Closed"),
      onError: (err) => console.error("Inline Error", err),
    });
  }, []);

  return (
    <div class="p-8 font-sans space-y-6">
      <h1 class="text-2xl font-bold">Naija Tax SDK Demo</h1>
      <p class="text-gray-600">This is your development playground.</p>

      {/* Example 2: Popup Iframe render test */}
      <div class="space-y-2">
        <h2 class="text-xl font-semibold">Popup Iframe Widget</h2>
        <button
          class="px-4 py-2 rounded-lg text-white font-medium shadow 
           transition hover:opacity-90 bg-green-800"
          onClick={() =>
            NaijaTaxWidgetSDK.popup({
              autoOpen: true,
              appName: "Devfest Tax Assistant",
              onMessage: (data) =>
                console.log("Popup Message:", data),
              onClose: () => console.log("Popup Closed"),
              onError: (err) => console.error("Popup Error:", err),
            })
          }
        >
          Open Popup Widget
        </button>
      </div>

      {/* Example 1: Inline render test */}
      <div class="space-y-2">
        <h2 class="text-xl font-semibold">Inline Widget</h2>
        <div
          id="inline-widget-container"
          class="border border-gray-300 rounded-lg h-[calc(100vh-300px)] overflow-auto"
        />
      </div>
    </div>
  );
}
