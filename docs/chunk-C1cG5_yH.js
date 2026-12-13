import{in as h}from"./main.js";var l=500;var R=(a,s,c,t)=>{if(!a.persisted||!s)return;let f=Date.now(),r=()=>{let o=c();if(s.value!==o){s.type===`password`?t(s.value):s.value=o;return}Date.now()-f<l&&h(r)};h(r)};export{R as t};
//# debugId=05e804ec-8749-5e3f-aafe-43a3b170e64e
//# sourceMappingURL=chunk-C1cG5_yH.js.map