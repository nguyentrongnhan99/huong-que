'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';

type Props={shape:string;color:string;size:number;pattern:string;message:string;scent:string;qr?:string;qrSide:string};
export function Candle3D({shape,color,size,pattern,message,scent,qr,qrSide}:Props){
 const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=host.current;if(!el)return;
 const scene=new THREE.Scene();scene.background=new THREE.Color('#e9e4d8');
 const camera=new THREE.PerspectiveCamera(35,1,0.1,100);camera.position.set(0,3.2,6);
 const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;el.appendChild(renderer.domElement);
 const controls=new OrbitControls(camera,renderer.domElement);controls.enablePan=false;controls.enableZoom=true;controls.minDistance=4;controls.maxDistance=10;controls.target.set(0,1,0);controls.update();
 scene.add(new THREE.HemisphereLight(0xffffff,0x76634e,2));const lamp=new THREE.DirectionalLight(0xffffff,2.2);lamp.position.set(3,6,5);scene.add(lamp);
 const group=new THREE.Group();scene.add(group);const scale=[.82,1,1.16][size];group.scale.setScalar(scale);
 const points=shape==='Bầu tròn'?[[.62,0],[.85,.1],[1,.5],[1.03,1.1],[.86,1.8],[.68,2]]:shape==='Bát thấp'?[[.48,0],[.82,.12],[1.12,.6],[1.2,1.05]]:[[.77,0],[.9,.07],[.9,2]];
 const h=points[points.length-1][1];const geo=new THREE.LatheGeometry(points.map(([x,y])=>new THREE.Vector2(x,y)),64);const mat=new THREE.MeshStandardMaterial({color,roughness:.45,metalness:.03,side:THREE.DoubleSide});group.add(new THREE.Mesh(geo,mat));
 const wax=new THREE.Mesh(new THREE.CircleGeometry(points[points.length-1][0]*.97,64),new THREE.MeshStandardMaterial({color:'#f3e9d6',roughness:1}));wax.rotation.x=-Math.PI/2;wax.position.y=h+.01;group.add(wax);
 const wick=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.22,8),new THREE.MeshStandardMaterial({color:'#35271e'}));wick.position.y=h+.11;group.add(wick);
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;const ctx=canvas.getContext('2d')!;ctx.fillStyle='#f5f0e4';ctx.fillRect(0,0,1024,512);ctx.textAlign='center';ctx.fillStyle='#344333';ctx.font='48px Georgia';ctx.fillText('HƯƠNG QUÊ',512,105);ctx.font='30px Georgia';ctx.fillText(scent||'MÙI HƯƠNG',512,165);ctx.font='60px Georgia';ctx.fillText(pattern==='Cành sen'?'❀':pattern==='Hoa bưởi'?'✿':pattern==='Sóng nước'?'〰':pattern==='Vẽ riêng'?'✧':'',512,240);ctx.font='34px sans-serif';const words=message.split(/\s+/);let line='',y=300;for(const word of words){const next=line?line+' '+word:word;if(ctx.measureText(next).width>850){ctx.fillText(line,512,y);line=word;y+=46}else line=next}if(line)ctx.fillText(line,512,y);
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;const label=new THREE.Mesh(new THREE.CylinderGeometry(shape==='Bầu tròn'?1.055:shape==='Bát thấp'?1.02:.907,shape==='Bầu tròn'?1.055:shape==='Bát thấp'?1.02:.907,shape==='Bát thấp'?.55:.85,64,1,true,-.65,1.3),new THREE.MeshBasicMaterial({map:tex,transparent:false,side:THREE.DoubleSide}));label.position.y=shape==='Bát thấp'?.65:1; group.add(label);
 let qrTexture:THREE.Texture|undefined;if(qr){const img=new Image();img.onload=()=>{qrTexture=new THREE.Texture(img);qrTexture.needsUpdate=true;qrTexture.colorSpace=THREE.SRGBColorSpace;const plane=new THREE.Mesh(new THREE.PlaneGeometry(.35,.35),new THREE.MeshBasicMaterial({map:qrTexture,side:THREE.DoubleSide}));const radius=shape==='Bầu tròn'?1.065:shape==='Bát thấp'?1.03:.92;plane.position.set(0,shape==='Bát thấp'?.4:.66,qrSide==='back'?-radius:radius);if(qrSide==='back')plane.rotation.y=Math.PI;group.add(plane)};img.src=qr}
 const resize=()=>{const w=el.clientWidth,h=el.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()};const observer=new ResizeObserver(resize);observer.observe(el);resize();let frame=0;const render=()=>{frame=requestAnimationFrame(render);controls.update();renderer.render(scene,camera)};render();
 return()=>{cancelAnimationFrame(frame);observer.disconnect();controls.dispose();geo.dispose();mat.dispose();tex.dispose();qrTexture?.dispose();group.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose()}});renderer.dispose();renderer.domElement.remove()};
 },[shape,color,size,pattern,message,scent,qr,qrSide]);return <div ref={host} className="candle-3d" aria-label="Mẫu nến 3D, kéo để xoay"/>;
}
