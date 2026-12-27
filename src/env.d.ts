/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare module "qrcode";

interface Window {
  QRCode?: any;
}

declare namespace astroHTML.JSX {
  interface FormHTMLAttributes {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: string | boolean;
  }
  interface InputHTMLAttributes {
    toolparamtitle?: string;
    toolparamdescription?: string;
  }
  interface TextareaHTMLAttributes {
    toolparamtitle?: string;
    toolparamdescription?: string;
  }
  interface SelectHTMLAttributes {
    toolparamtitle?: string;
    toolparamdescription?: string;
  }
}
