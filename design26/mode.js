'use strict';
const preference='theme';
const deviceDark=window.matchMedia('(prefers-color-scheme: dark)');
let explicitMode=null;
try{explicitMode=localStorage.getItem(preference)}catch{}
const preferredTheme=()=>explicitMode==='dark'||explicitMode==='light'?explicitMode:deviceDark.matches?'dark':'light';
document.documentElement.dataset.mode=preferredTheme();
