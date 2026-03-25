import React from "react";
const THEMES = {
  light: {
    bg:"#FAF0F0", surface:"#FFF8F8", surfaceAlt:"#F0E4E4",
    border:"#E0C0C0", borderLight:"#EAD4D4",
    ink:"#1A0808", inkMuted:"#4A1818", inkFaint:"#8A5858",
    gold:"#D42020", goldLight:"#D4202022", goldDark:"#D42020",
    infoPrimary:"#D42020", infoLight:"#D4202022",
    btpPrimary:"#D42020", btpLight:"#D4202022",
    print3dPrimary:"#D42020", print3dLight:"#D4202022",
    ok:"#2E7D52", okBg:"#D2EDE0", warn:"#C07020", warnBg:"#FAECD0",
    danger:"#B03030", dangerBg:"#F2D8D8",
    mapBlue:"#D42020", mapGreen:"#2E7D52", mapRed:"#B03030",
  },
  dark: {
    bg:"#0A0404", surface:"#140808", surfaceAlt:"#1E0C0C",
    border:"#2A1010", borderLight:"#220C0C",
    ink:"#FFF4F4", inkMuted:"#A07070", inkFaint:"#503030",
    gold:"#E84040", goldLight:"#E8404022", goldDark:"#E84040",
    infoPrimary:"#E84040", infoLight:"#E8404022",
    btpPrimary:"#E84040", btpLight:"#E8404022",
    print3dPrimary:"#E84040", print3dLight:"#E8404022",
    ok:"#3A9A62", okBg:"#0A1E14", warn:"#D09040", warnBg:"#1E1408",
    danger:"#C04040", dangerBg:"#1E0808",
    mapBlue:"#E84040", mapGreen:"#3AAA6A", mapRed:"#C04040",
  }
};
const T = {...THEMES.light};
export function applyTheme(dark) { const src=dark?THEMES.dark:THEMES.light; Object.assign(T,src); return T; }
const ThemeCtx = React.createContext("light");
const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500&family=Syne:wght@400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Syne',sans-serif;background:${T.bg};color:${T.ink};}
.th{text-align:left;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:${T.inkFaint};padding-bottom:8px;border-bottom:1px solid ${T.border};padding-right:10px;cursor:pointer;user-select:none;white-space:nowrap;}
.th:hover{color:${T.gold};}
.td{padding:8px 10px 8px 0;font-size:13px;border-bottom:1px solid ${T.borderLight};vertical-align:middle;}
tr:last-child .td{border-bottom:none;}
.rh:hover td{background:rgba(212,32,32,.04);}
.card{background:${T.surface};border:1px solid ${T.border};border-radius:14px;padding:22px;}
.lbtn{background:none;border:none;cursor:pointer;font-family:'Syne',sans-serif;font-size:13px;padding:0;text-align:left;}
.pill{display:inline-block;border-radius:5px;padding:2px 9px;font-size:11px;font-weight:700;letter-spacing:.03em;white-space:nowrap;}
.sel{font-size:11px;font-family:'Syne',sans-serif;border:1px solid ${T.border};border-radius:5px;padding:3px 5px;background:${T.surfaceAlt};cursor:pointer;color:${T.ink};}
.inp{font-size:12px;font-family:'Syne',sans-serif;border:1px solid ${T.border};border-radius:6px;padding:4px 8px;background:${T.surfaceAlt};color:${T.ink};width:80px;}
.inp:focus{outline:none;border-color:${T.gold};}
.tbtn{padding:6px 16px;border-radius:8px;border:none;cursor:pointer;font-family:'Syne',sans-serif;font-size:13px;font-weight:500;transition:all .15s;}
.stitle{font-family:'Playfair Display',serif;font-size:17px;font-weight:400;color:${T.inkMuted};margin-bottom:14px;}
.hide-mobile{display:none !important;} .show-mobile{display:flex !important;}
@media(min-width:768px){.hide-mobile{display:unset !important;}.show-mobile{display:none !important;}.hide-desktop{display:none !important;}}
@media(max-width:767px){.hide-desktop{display:flex !important;}.card{padding:14px;}.stitle{font-size:15px;}.lp-grid{grid-template-columns:1fr !important;}.lp-cta{flex-direction:column !important;gap:12px !important;}.lp-hero-title{font-size:44px !important;}.lp-contact-grid{grid-template-columns:1fr !important;}.lp-section{padding:40px 20px !important;}.lp-hero{padding:60px 20px !important;}}
@media(max-width:1023px){.card{overflow-x:auto;-webkit-overflow-scrolling:touch;}table{min-width:580px;white-space:nowrap;}}
@media(max-width:767px){table{min-width:460px;font-size:11px;}.th{font-size:10px;}.td{font-size:11px;padding:5px 6px 5px 0;}.pill{font-size:10px;}}
@media(min-width:1920px){body{font-size:15px;}.card{padding:26px;}.stitle{font-size:19px;}}
`;
export { T, THEMES, ThemeCtx, css };
