export const THEME_STORAGE_KEY = "nearfix-theme";

/**
 * Synchronous pre-paint script injected in <head> to prevent theme flash (FOUC).
 * Resolves saved preference ('light' | 'dark' | 'system') and applies
 * data-theme, .dark class, and color-scheme immediately.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var k="${THEME_STORAGE_KEY}";var s=localStorage.getItem(k);var m=s==="light"||s==="dark"||s==="system"?s:"system";var d=m==="system"?(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):m;var r=document.documentElement;r.setAttribute("data-theme",d);r.setAttribute("data-theme-mode",m);r.classList.toggle("dark",d==="dark");r.style.colorScheme=d;}catch(e){}})();`;
