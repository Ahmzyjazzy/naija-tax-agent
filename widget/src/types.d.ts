export interface WidgetController {
  /**
   * Shows the iframe/widget.
   */
  open: () => void;
  /**
   * Hides the iframe/widget.
   */
  close: () => void;
  /**
   * Removes the iframe from the DOM and cleans up global event listeners.
   */
  destroy: () => void;
  /**
   * The actual iframe DOM element.
   */
  iframe: HTMLIFrameElement;
}

export interface PopupWidgetConfig {
  appName?: string;
  brandColor?: string;
  onMessage?: (data: any) => void;
  onError?: (error: any) => void;
  onClose?: () => void;
  beforeOpen?: () => void;
  autoOpen?: boolean;
}

export interface InlineWidgetConfig extends PopupWidgetConfig {
  containerId: string;
}