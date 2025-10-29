import mountInline from "./strategy/inline";
import mountPopup from "./strategy/popup";
import type { PopupWidgetConfig, InlineWidgetConfig } from "./types";

const NaijaTaxAgentSDK = {
  renderInline: (config: InlineWidgetConfig) => mountInline(config),
  popup: (config: PopupWidgetConfig) => mountPopup(config),
};

export default NaijaTaxAgentSDK;