/**
 * The site is dark-only. Light, Auto, and clock-based switching have been removed.
 * Leftover cookies and localStorage from the old picker are ignored and cleared
 * on first paint so a stored light preference cannot come back.
 */

export const THEME_KEY = "your-lab-theme";
export const THEME_AUTO_KEY = "your-lab-theme-auto";
export const THEME_COOKIE = "your_lab_theme";

export const FORCED_THEME = "dark" as const;
export type ResolvedTheme = "dark";

export const THEME_BG = { dark: "#0a0f1c", light: "#f1f5fa" } as const;

/**
 * Inline script that runs before first paint. Forces dark, ignores prefers-color-scheme
 * and any saved light/auto preference, and expires the old theme cookie / localStorage keys.
 * Keep it dependency-free and ES5.
 */
export const themeBootScript = `(function(){try{
var d=document.documentElement;
d.setAttribute("data-theme","dark");
d.removeAttribute("data-theme-mode");
d.removeAttribute("data-theme-auto");
d.style.colorScheme="dark";
d.style.backgroundColor=${JSON.stringify(THEME_BG.dark)};
try{localStorage.removeItem(${JSON.stringify(THEME_KEY)});localStorage.removeItem(${JSON.stringify(THEME_AUTO_KEY)});}catch(e){}
var sec=location.protocol==="https:"?"; Secure":"";
document.cookie=${JSON.stringify(THEME_COOKIE)}+"=; Path=/; Max-Age=0; SameSite=Lax"+sec;
var metas=document.querySelectorAll('meta[name="theme-color"]');
for(var i=0;i<metas.length;i++){metas[i].removeAttribute("media");metas[i].setAttribute("content",${JSON.stringify(THEME_BG.dark)});}
}catch(e){}})();`;
