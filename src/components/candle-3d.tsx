'use client';

import { useText } from '@/components/locale-provider';
import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { defaultStickerPlacement, normalizeStickerPlacement, type StickerPlacement } from '@/lib/studio';
import styles from './memory-studio.module.css';

type Props = {
  color: string;
  ink: string;
  pattern: string;
  sticker?: string;
  patternName?: string;
  placement: StickerPlacement;
  onPlacementChange: (placement: StickerPlacement) => void;
  canPlace: boolean;
  topColor?: string;
  lid: boolean;
  qr?: string;
  qrPalette: { ink: string; ground: string };
  coreColors?: string[];
};

type Viewer = {
  scene: THREE.Scene;
  body: THREE.MeshStandardMaterial;
  wax: THREE.MeshStandardMaterial;
  lid: THREE.Group;
  wick: THREE.Mesh;
  label: THREE.CanvasTexture;
  ctx: CanvasRenderingContext2D;
  controls: OrbitControls;
  camera: THREE.PerspectiveCamera;
  vessel: THREE.Group;
  core: THREE.Group;
  layers: THREE.Mesh<THREE.CylinderGeometry, THREE.MeshStandardMaterial>[];
  qr: THREE.Mesh<THREE.CylinderGeometry, THREE.MeshBasicMaterial>;
  render: () => void;
};

function paintMotif(ctx: CanvasRenderingContext2D, motif: string, ink: string) {
  if (motif === 'plain') return;
  ctx.save();
  ctx.translate(512, 286);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  function trace(draw: () => void) {
    ctx.beginPath();
    draw();
    ctx.stroke();
  }
  function ellipse(x: number, y: number, a: number, b: number, angle = 0) {
    trace(() => { ctx.ellipse(x, y, a, b, angle, 0, Math.PI * 2); });
  }
  function polygon(...points: [number, number][]) {
    trace(() => { points.forEach(([x, y], index) => index === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)); });
  }

  if (motif === 'lotus') {
    trace(() => {
      ctx.moveTo(0, 55); ctx.quadraticCurveTo(-52, 10, 0, -88); ctx.quadraticCurveTo(52, 10, 0, 55);
      ctx.moveTo(0, 55); ctx.quadraticCurveTo(-85, 58, -109, -20); ctx.quadraticCurveTo(-40, -24, 0, 55);
      ctx.moveTo(0, 55); ctx.quadraticCurveTo(85, 58, 109, -20); ctx.quadraticCurveTo(40, -24, 0, 55);
      ctx.moveTo(-100, 86); ctx.quadraticCurveTo(0, 107, 100, 86);
    });
  } else if (motif === 'pomelo' || motif === 'chrysanthemum' || motif === 'milkflower') {
    const petals = motif === 'pomelo' ? 5 : motif === 'milkflower' ? 4 : 10;
    const spacing = motif === 'chrysanthemum' ? 45 : 48;
    for (let i = 0; i < petals; i++) {
      const angle = (i / petals) * Math.PI * 2;
      ellipse(Math.cos(angle) * spacing, Math.sin(angle) * spacing, 30, 13, angle);
    }
    ellipse(0, 0, 13, 13);
    if (motif === 'milkflower') ellipse(65, 48, 21, 8, .6);
  } else if (motif === 'bicycle') {
    ellipse(-72, 45, 42, 42); ellipse(73, 45, 42, 42);
    polygon([-72, 45], [-34, -28], [19, 45], [-72, 45], [19, 45], [57, -26], [-34, -28]);
    polygon([73, 45], [49, -53], [76, -53]); polygon([-52, -40], [-20, -40]);
  } else if (motif === 'tea') {
    ellipse(0, 26, 58, 40);
    trace(() => {
      ctx.moveTo(-58, 20); ctx.quadraticCurveTo(-96, 7, -94, -25); ctx.quadraticCurveTo(-62, -25, -47, 0);
      ctx.moveTo(52, 2); ctx.quadraticCurveTo(112, -9, 87, 39); ctx.quadraticCurveTo(76, 54, 50, 49);
      ctx.moveTo(-34, -17); ctx.quadraticCurveTo(0, -50, 34, -17);
      ctx.moveTo(0, -35); ctx.lineTo(0, -48);
    });
  } else if (motif === 'rice') {
    trace(() => { ctx.moveTo(-56, 88); ctx.quadraticCurveTo(-4, 34, 20, -81); });
    for (let i = 0; i < 4; i++) {
      ellipse(33 - i * 12, -62 + i * 25, 20, 9, -.6);
      ellipse(4 - i * 12, -68 + i * 25, 19, 9, 1.1);
    }
  } else if (motif === 'strawstack') {
    trace(() => {
      ctx.moveTo(-100, 68); ctx.quadraticCurveTo(-67, 18, -25, -63);
      ctx.quadraticCurveTo(0, -88, 25, -63); ctx.quadraticCurveTo(67, 18, 100, 68);
      ctx.quadraticCurveTo(0, 94, -100, 68);
    });
    for (const x of [-38, -19, 0, 19, 38]) {
      trace(() => { ctx.moveTo(x * 1.9, 61); ctx.quadraticCurveTo(x, 16, x * .55, -42); });
    }
  } else if (motif === 'kite') {
    polygon([0, -80], [-66, -12], [0, 38], [66, -12], [0, -80], [0, 38]);
    polygon([-66, -12], [66, -12]);
    trace(() => { ctx.moveTo(0, 38); ctx.bezierCurveTo(66, 45, -43, 76, 26, 98); });
  } else if (motif === 'swallow') {
    trace(() => {
      ctx.moveTo(-95, -54); ctx.quadraticCurveTo(-28, -40, 0, 4);
      ctx.quadraticCurveTo(27, -40, 95, -54); ctx.quadraticCurveTo(72, 2, 24, 22);
      ctx.lineTo(35, 67); ctx.lineTo(0, 47); ctx.lineTo(-35, 67); ctx.lineTo(-24, 22);
      ctx.quadraticCurveTo(-72, 2, -95, -54);
    });
  }
  ctx.restore();
}

function paintLabel(viewer: Viewer, placement: StickerPlacement, pattern: string, ink: string, logo?: HTMLCanvasElement, sticker?: HTMLImageElement, darkGlaze = false) {
  const { ctx, label } = viewer;
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  if (logo) ctx.drawImage(logo, width / 2 - 180, height / 2 - 102, 360, 204);
  if (pattern !== 'plain') {
    const y = (1 - placement.height) * height;
    for (const wrap of [-width, 0, width]) {
      const x = (.5 + placement.turn) * width + wrap;
      ctx.save();
      ctx.translate(x, y);
      if (sticker) {
        const scale = 330 * placement.scale / Math.max(sticker.naturalWidth, sticker.naturalHeight);
        const w = sticker.naturalWidth * scale;
        const h = sticker.naturalHeight * scale;
        if (darkGlaze) {
          ctx.shadowColor = '#F9F4E8C9';
          ctx.shadowBlur = 6;
        }
        ctx.drawImage(sticker, -w / 2, -h / 2, w, h);
      } else {
        ctx.scale(placement.scale, placement.scale);
        ctx.translate(-512, -286);
        paintMotif(ctx, pattern, ink);
      }
      ctx.restore();
    }
  }
  label.needsUpdate = true;
  viewer.render();
}

const overviewMinimum = 4.8;
const scanDistance = 2.15;
const qrSize = .50;
const qrRadius = .929;
const qrHeight = .98;
const stickerSurface = { radius: .928, bottom: .22, height: 1.69 };

function resetView(stage: Viewer) {
  stage.controls.minDistance = overviewMinimum;
  stage.controls.reset();
}

function aimAtQr(stage: Viewer, closeup = false) {
  const { camera, controls } = stage;
  const height = closeup ? qrHeight : 1.09;
  const radius = closeup ? scanDistance : 6.8;
  controls.minDistance = closeup ? scanDistance : overviewMinimum;
  controls.target.set(0, height, 0);
  camera.position.set(0, height + (closeup ? 0 : .38), -radius);
  controls.update();
  stage.render();
}

export function Candle3D({ color, ink, pattern, sticker, patternName, placement, onPlacementChange, canPlace, topColor, lid, qr, qrPalette, coreColors }: Props) {
  const t = useText();
  const host = useRef<HTMLDivElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const qrCanvas = useRef<HTMLCanvasElement>(null);
  const decalSurface = useRef<THREE.Mesh | null>(null);
  const drag = useRef<number | null>(null);
  const [fallback, setFallback] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [logos, setLogos] = useState<{ red: HTMLCanvasElement; white: HTMLCanvasElement; redImage: string; whiteImage: string }>();
  const [loadedSticker, setLoadedSticker] = useState<{ src: string; image: HTMLImageElement }>();
  const darkGlaze = ['#78513e', '#7a2e1e', '#586647'].includes(color.toLowerCase());
  const placeMode = canPlace && placing && pattern !== 'plain';

  useEffect(() => {
    const source = new Image();
    source.onload = () => {
      const mask = document.createElement('canvas');
      mask.width = source.naturalWidth;
      mask.height = source.naturalHeight;
      const ctx = mask.getContext('2d')!;
      ctx.drawImage(source, 0, 0);
      const pixels = ctx.getImageData(0, 0, mask.width, mask.height);
      for (let i = 0; i < pixels.data.length; i += 4) {
        pixels.data[i + 3] = Math.min(255, Math.max(0, (247 - pixels.data[i + 1]) * 1.2));
      }
      ctx.putImageData(pixels, 0, 0);
      const recolor = (color: string) => {
        const canvas = document.createElement('canvas');
        canvas.width = mask.width;
        canvas.height = mask.height;
        const context = canvas.getContext('2d')!;
        context.drawImage(mask, 0, 0);
        context.globalCompositeOperation = 'source-in';
        context.fillStyle = color;
        context.fillRect(0, 0, canvas.width, canvas.height);
        return canvas;
      };
      const red = recolor('#941735');
      const white = recolor('#ffffff');
      setLogos({ red, white, redImage: red.toDataURL(), whiteImage: white.toDataURL() });
    };
    source.src = '/mien-huong/brand/wordmark.webp';
    return () => { source.onload = null; };
  }, []);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      const frame = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(frame);
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    element.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(31, 1, .1, 30);
    camera.position.set(.28, 2.95, 6.8);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minDistance = overviewMinimum;
    controls.maxDistance = 9.5;
    controls.maxPolarAngle = Math.PI * .54;
    controls.target.set(0, 1.09, 0);
    controls.update();
    controls.saveState();

    const render = () => renderer.render(scene, camera);
    controls.addEventListener('change', render);
    scene.add(new THREE.HemisphereLight('#fff8e8', '#655746', 2.15));
    const key = new THREE.DirectionalLight('#fff2d9', 2.1);
    key.position.set(-3, 5, 3);
    scene.add(key);
    const fill = new THREE.DirectionalLight('#fff7ec', .85);
    fill.position.set(3, 2, -4);
    scene.add(fill);

    const vessel = new THREE.Group();
    const core = new THREE.Group();
    scene.add(vessel, core);
    const layers = Array.from({length: 3}, () => new THREE.Mesh(
      new THREE.CylinderGeometry(.817, .817, 1, 96),
      new THREE.MeshStandardMaterial({roughness: .8}),
    ));
    core.add(...layers);
    const body = new THREE.MeshStandardMaterial({ roughness: .29, metalness: .09 });
    const jarProfile = [[0, .05], [.79, .05], [.86, .08], [.91, .14], [.925, .22], [.925, 1.91], [.91, 1.98], [.88, 2], [.836, 1.98], [.817, 1.94], [.817, 1.68]];
    vessel.add(new THREE.Mesh(new THREE.LatheGeometry(jarProfile.map(([x, y]) => new THREE.Vector2(x, y)), 96), body));

    const wax = new THREE.MeshStandardMaterial({ roughness: .82 });
    const waxMesh = new THREE.Mesh(new THREE.CircleGeometry(.821, 96), wax);
    waxMesh.rotation.x = -Math.PI / 2;
    waxMesh.position.y = 1.82;
    vessel.add(waxMesh);
    const wick = new THREE.Mesh(new THREE.CylinderGeometry(.014, .021, .18, 10), new THREE.MeshStandardMaterial({ color: '#3c2d25' }));
    wick.position.y = 1.902;
    scene.add(wick);

    const cap = new THREE.Group();
    const topProfile = [[0, 1.984], [.869, 1.984], [.916, 2.015], [.924, 2.096], [.895, 2.124], [0, 2.124]];
    cap.add(new THREE.Mesh(new THREE.LatheGeometry(topProfile.map(([x, y]) => new THREE.Vector2(x, y)), 96), body));
    vessel.add(cap);

    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 2048;
    labelCanvas.height = 640;
    const ctx = labelCanvas.getContext('2d')!;
    const label = new THREE.CanvasTexture(labelCanvas);
    label.colorSpace = THREE.SRGBColorSpace;
    label.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const labelMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(stickerSurface.radius, stickerSurface.radius, stickerSurface.height, 96, 1, true, -Math.PI, Math.PI * 2),
      new THREE.MeshBasicMaterial({ map: label, transparent: true, depthWrite: false, toneMapped: false }),
    );
    labelMesh.position.y = stickerSurface.bottom + stickerSurface.height / 2;
    decalSurface.current = labelMesh;
    vessel.add(labelMesh);

    const qrArc = qrSize / qrRadius;
    const code = new THREE.Mesh(
      new THREE.CylinderGeometry(qrRadius, qrRadius, qrSize, 32, 1, true, -qrArc / 2, qrArc),
      new THREE.MeshBasicMaterial({ toneMapped: false }),
    );
    code.position.y = qrHeight;
    code.rotation.y = Math.PI;
    code.visible = false;
    vessel.add(code);

    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = shadowCanvas.height = 128;
    const shadowCtx = shadowCanvas.getContext('2d')!;
    const gradient = shadowCtx.createRadialGradient(64, 64, 14, 64, 64, 64);
    gradient.addColorStop(0, 'rgba(58,45,38,.42)');
    gradient.addColorStop(1, 'rgba(58,45,38,0)');
    shadowCtx.fillStyle = gradient;
    shadowCtx.fillRect(0, 0, 128, 128);
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false }));
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const resize = () => {
      const { clientWidth, clientHeight } = element;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      render();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    viewer.current = { scene, body, wax, lid: cap, wick, label, ctx, controls, camera, vessel, core, layers, qr: code, render };
    resize();
    return () => {
      viewer.current = null;
      decalSurface.current = null;
      observer.disconnect();
      controls.dispose();
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      label.dispose();
      shadowTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    if (!sticker) return;
    const image = new Image();
    image.onload = () => setLoadedSticker({ src: sticker, image });
    image.src = sticker;
    return () => { image.onload = null; };
  }, [sticker]);

  useEffect(() => {
    const stage = viewer.current;
    if (!stage) return;
    stage.body.color.set(color);
    stage.wax.color.set(topColor || '#e9d9bd');
    stage.lid.visible = lid;
    stage.vessel.visible = !coreColors;
    stage.core.visible = !!coreColors;
    const count = coreColors?.length || 1;
    stage.layers.forEach((layer, index) => {
      const tint = coreColors?.[index];
      layer.visible = !!tint;
      if (tint) layer.material.color.set(tint);
      layer.scale.y = 1.74 / count;
      layer.position.y = .08 + ((count - index - .5) * 1.74 / count);
    });
    stage.wick.position.y = coreColors ? 1.9 : 1.902;
    stage.wick.visible = !!coreColors || !lid;
    const image = loadedSticker?.src === sticker ? loadedSticker?.image : undefined;
    paintLabel(stage, placement, sticker && !image ? 'plain' : pattern, ink, darkGlaze ? logos?.white : logos?.red, image, darkGlaze);
  }, [color, ink, placement, pattern, sticker, loadedSticker, topColor, lid, logos, coreColors, darkGlaze]);

  useEffect(() => {
    if (viewer.current) viewer.current.controls.enabled = !placeMode;
  }, [placeMode]);

  useEffect(() => {
    const stage = viewer.current;
    if (!stage) return;
    if (!qr) {
      if (stage.controls.minDistance === scanDistance) resetView(stage);
      return;
    }
    aimAtQr(stage, stage.controls.minDistance === scanDistance);
  }, [qr]);

  useEffect(() => {
    const stage = viewer.current;
    const canvas = qrCanvas.current;
    if (!stage || !qr || !canvas) return;
    const plate = stage.qr;
    let texture: THREE.CanvasTexture | undefined;
    const frame = requestAnimationFrame(() => {
      texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.magFilter = THREE.NearestFilter;
      texture.minFilter = THREE.NearestFilter;
      plate.material.map = texture;
      plate.material.needsUpdate = true;
      plate.visible = true;
      stage.render();
    });
    return () => {
      cancelAnimationFrame(frame);
      texture?.dispose();
      plate.material.map = null;
      plate.visible = false;
      if (viewer.current === stage) stage.render();
    };
  }, [qr, qrPalette]);

  function rotate(delta: number) {
    const stage = viewer.current;
    if (!stage) return;
    const offset = stage.camera.position.clone().sub(stage.controls.target);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), delta);
    stage.camera.position.copy(stage.controls.target.clone().add(offset));
    stage.controls.update();
    stage.render();
  }

  function moveSticker(event: PointerEvent<HTMLDivElement>) {
    const stage = viewer.current;
    const surface = decalSurface.current;
    if (!stage || !surface) return false;
    const box = event.currentTarget.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(
      2 * (event.clientX - box.left) / box.width - 1,
      1 - 2 * (event.clientY - box.top) / box.height,
    ), stage.camera);
    const coordinate = ray.intersectObject(surface)[0]?.uv;
    if (!coordinate) return false;
    onPlacementChange(normalizeStickerPlacement({ ...placement, turn: coordinate.x - .5, height: coordinate.y }));
    return true;
  }

  const qrArtwork = qr && <QRCodeCanvas ref={qrCanvas} className={styles.fallbackQr} size={336} value={qr}
    marginSize={4} fgColor={qrPalette.ink} bgColor={qrPalette.ground} aria-hidden="true"/>;

  return (
    <>
      <div className={styles.stage} ref={host} role="img" data-placing={placeMode}
        aria-label={fallback ? t("Hình minh họa nến") : placeMode ? t("Kéo để đặt họa tiết trên hũ") : t("Mô hình nến 3D, có thể xoay bằng thao tác kéo")}
        onPointerDown={event => {
          if (!placeMode || !event.isPrimary || event.button !== 0 || !moveSticker(event)) return;
          drag.current = event.pointerId;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => { if (drag.current === event.pointerId) moveSticker(event); }}
        onLostPointerCapture={() => { drag.current = null; }}>
        {fallback && (
          coreColors ? <div className="feedback-core">{coreColors.map((tint,index)=><div key={index} style={{backgroundColor:tint}}/>)}</div> :
          <div className={styles.fallbackJar} style={{ backgroundColor: color, color: ink }} data-has-qr={!!qr} data-dark-glaze={darkGlaze}>
            {logos && <div className={styles.fallbackLogo} style={{backgroundImage:`url(${darkGlaze ? logos.whiteImage : logos.redImage})`}} />}
            {sticker ? <div className={styles.fallbackSticker} style={{backgroundImage:`url(${sticker})`, transform:`scale(${placement.scale})`}} role="img" aria-label={patternName}/> : pattern !== 'plain' && <span>{patternName}</span>}
            {qrArtwork}
          </div>
        )}
      </div>
      {!fallback && qrArtwork && <div hidden>{qrArtwork}</div>}
      {!fallback && (
        <div className={styles.viewControls} aria-label={t("Điều khiển mô hình")}>
          <button type="button" className="option" onClick={() => rotate(-Math.PI / 4)}>{t("Xoay trái")}</button>
          <button type="button" className="option" onClick={() => {
            if (viewer.current) resetView(viewer.current);
          }}>{t("Về góc đầu")}</button>
          <button type="button" className="option" onClick={() => rotate(Math.PI / 4)}>{t("Xoay phải")}</button>
          {qr && !coreColors && <button type="button" className="option" onClick={() => {
            if (viewer.current) aimAtQr(viewer.current, true);
          }}>{t("Phóng mã QR trên hũ")}</button>}
        </div>
      )}
      {canPlace && pattern !== 'plain' && (
        <div className={styles.stickerControls} aria-label={t("Vị trí và kích thước họa tiết")}>
          {!fallback && <button type="button" className="option" aria-pressed={placeMode} onClick={() => setPlacing(!placing)}>{placeMode ? t("Xong vị trí") : t("Di chuyển họa tiết")}</button>}
          <label>{t("Kích thước họa tiết")}<input type="range" min=".4" max="1.45" step=".01" value={placement.scale}
            onChange={event => onPlacementChange({ ...placement, scale: Number(event.target.value) })} /></label>
          {placeMode && <><p>{t("Kéo trên thân hũ để đặt họa tiết, dùng các nút xoay để chọn mặt khác.")}</p>
            <label>{t("Xoay vị trí quanh hũ")}<input type="range" min="-.5" max=".49" step=".01" value={placement.turn}
              onChange={event => onPlacementChange({ ...placement, turn: Number(event.target.value) })} /></label>
            <label>{t("Độ cao trên hũ")}<input type="range" min=".06" max=".94" step=".01" value={placement.height}
              onChange={event => onPlacementChange({ ...placement, height: Number(event.target.value) })} /></label></>}
          <button type="button" className="option" onClick={() => onPlacementChange(defaultStickerPlacement)}>{t("Đặt lại họa tiết")}</button>
        </div>
      )}
    </>
  );
}
