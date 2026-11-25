/** Convert the browser's recording into mono PCM WAV, which plays in mobile Safari as well as Chrome. */
export async function toPortableWav(blob:Blob, options?: { maxSourceDuration: number }):Promise<Blob>{
  const context=new AudioContext();
  try{
    const decoded=await context.decodeAudioData(await blob.arrayBuffer());
    if(options && decoded.duration > options.maxSourceDuration){
      throw new Error('Hãy chọn đoạn ghi âm dài tối đa 29 giây.');
    }
    const sampleRate=22050;
    const length=Math.min(Math.ceil(decoded.duration*sampleRate),29*sampleRate);
    if(!length)throw new Error('Bản ghi không có âm thanh.');
    const offline=new OfflineAudioContext(1,length,sampleRate);
    const source=offline.createBufferSource();source.buffer=decoded;source.connect(offline.destination);source.start();
    const samples=(await offline.startRendering()).getChannelData(0);
    const buffer=new ArrayBuffer(44+samples.length*2);const view=new DataView(buffer);
    const str=(offset:number,value:string)=>{for(let i=0;i<value.length;i++)view.setUint8(offset+i,value.charCodeAt(i))};
    str(0,'RIFF');view.setUint32(4,36+samples.length*2,true);str(8,'WAVE');str(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,sampleRate,true);view.setUint32(28,sampleRate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);str(36,'data');view.setUint32(40,samples.length*2,true);
    for(let i=0;i<samples.length;i++){const sample=Math.max(-1,Math.min(1,samples[i]));view.setInt16(44+i*2,sample<0?sample*32768:sample*32767,true)}
    return new Blob([buffer],{type:'audio/wav'});
  } finally { await context.close(); }
}
