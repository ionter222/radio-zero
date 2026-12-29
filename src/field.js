function field(seed){
 function r(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 return Array.from({length:560},()=>[r(),r(),r(),r()])
}
const grains=field(588)
const cabinState={weather:"clear",lamp:true,frost:false,playing:false,wipes:[],aim:null}
