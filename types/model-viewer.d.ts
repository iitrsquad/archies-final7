import * as React from "react";

declare namespace JSX {
  interface IntrinsicElements {
    "model-viewer": React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement>,
      HTMLElement
    > & {
      src?: string;
      alt?: string;
      "auto-rotate"?: boolean;
      "rotation-per-second"?: string;
      "camera-controls"?: boolean;
      "disable-zoom"?: boolean;
      "shadow-intensity"?: string | number;
      exposure?: string | number;
      "camera-orbit"?: string;
      "environment-image"?: string;
      poster?: string;
    };
  }
}