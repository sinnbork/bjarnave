// Turns the microphone into quarter-second pieces of 16-bit sound.
registerProcessor('mic',class extends AudioWorkletProcessor{constructor(){super();this.b=new Int16Array(4000);this.n=0}
process(i){const c=i[0][0];if(c)for(const v of c){this.b[this.n++]=Math.max(-1,Math.min(1,v))*32767;if(this.n==4000){this.port.postMessage(this.b.slice().buffer);this.n=0}}return true}});
