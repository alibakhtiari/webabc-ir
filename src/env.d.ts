/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare module 'qrcode';

interface Window {
  QRCode?: any;
}

declare namespace astroHTML.JSX {
  interface FormHTMLAttributes {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: string | boolean;
  }
}
