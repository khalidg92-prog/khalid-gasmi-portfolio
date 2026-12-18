import { LANG_STORAGE_KEY } from "@/data/site";

/**
 * Inline <head> script: applies the saved language's lang/dir to <html> during HTML parsing,
 * before first paint, so returning English visitors never see an RTL layout flash.
 */
export const LANG_BOOT_SCRIPT = `(function(){try{var l=localStorage.getItem(${JSON.stringify(
  LANG_STORAGE_KEY,
)});if(l==="en"||l==="ar"){var h=document.documentElement;h.lang=l;h.dir=l==="ar"?"rtl":"ltr";}}catch(e){}})();`;
