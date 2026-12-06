'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { ArrowDown, ArrowUp, ShoppingBag } from 'lucide-react';
import { addToCart, type CartItem, type CartSelection } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { demoEvent } from '@/lib/demo-events';
import { formatPrice, imageUrl } from '@/lib/data';
import { moods, scentFamilies } from '@/lib/scent-profile';
import {
  getStudioPattern, getStudioPrice, getStudioScent, getWaxColor, isStudioMotif, isStudioRecipe, isTestedStudioRecipe,
  defaultStickerPlacement, getStudioPackageVariant, normalizeStickerPlacement, type StickerPlacement, type StudioQrPlacement,
  studioBasePrice, studioGlazes, studioLayers, studioPackagingForEdit, studioPackagingOptions, studioPatterns, studioScents, studioSuggestions,
  toSampleSlug, waxColors, type WaxLayer,
} from '@/lib/studio';
import { Candle3D } from './candle-3d';
import { VoiceGreeting } from './voice-greeting';
import styles from './memory-studio.module.css';

const steps = [
  ['Ướm hương, chọn sắc', 'Bắt đầu bằng mùi hương bạn yêu thích và chọn màu sáp để tạo nên sắc thái riêng cho ngọn nến.'],
  ['Khoác áo gốm Bát Tràng', 'Từ những sắc men của làng gốm Bát Tràng, chọn “chiếc áo” phù hợp để nâng niu ngọn nến.'],
  ['Điểm nét, vẽ duyên', 'Chạm vào họa tiết bạn thích để điểm tô trực tiếp trên hũ gốm.'],
  ['Gửi lời theo hương', 'Đặt tên cho ngọn nến, viết đôi dòng thương mến hoặc gửi lại giọng nói qua mã QR, để tâm tình được lưu giữ theo từng làn hương.'],
  ['Gói quà trao hương', 'Chọn cách gói quà và những chi tiết đi kèm, nâng niu từng chút để ngọn nến được chỉn chu trước khi trao đến người thương.'],
  ['Hương thành, thương gửi', 'Ngắm lại thành phẩm, kiểm tra từng lựa chọn và lời nhắn gửi để món quà được hoàn thiện, sẵn sàng trao đến người thương.'],
] as const;
const draftKey = 'mien-huong-studio-draft-v2';
const whiteLayer = (scentId: string): WaxLayer => ({ scentId, waxColorId: 'white' });

type Design = {
  layers: WaxLayer[]; glaze: string; pattern: string; placement: StickerPlacement; packaging: string; packagingVariant?: string; quantity: number;
  name: string; story: string; message: string; voiceId: string;
  qrSide: StudioQrPlacement;
};
type SavedDraft = Pick<Design,'layers'|'glaze'|'pattern'|'packaging'|'packagingVariant'|'quantity'> & {
  schemaVersion: 2; currentStep: number; updatedAt: string; entry?: 'memory'|'preference';
  shape?: string; placement?: StickerPlacement; qrSide?: StudioQrPlacement;
};
type StudioSelection = Extract<CartSelection,{kind:'studio'}>;
type VoiceQr = { id: string; url: string };

function initialDesign(scent: string, edit?: CartItem): Design {
  const choice = edit?.selection as StudioSelection | undefined;
  const packaging = studioPackagingForEdit(choice?.packaging ?? 'standard');
  return {
    layers: choice?.layers ?? choice?.scents.map(whiteLayer) ?? [whiteLayer(scent)],
    glaze: choice?.glaze ?? 'ivory', pattern: getStudioPattern(choice?.pattern ?? '')?.id ?? 'plain',
    placement: normalizeStickerPlacement(choice?.placement),
    packaging, packagingVariant: getStudioPackageVariant(packaging, choice?.packagingVariant)?.id ??
      studioPackagingOptions.find(option => option.id === packaging)?.variants[0].id,
    name: choice?.name === 'Dệt Hương' ? '' : choice?.name ?? '',
    quantity: edit?.quantity ?? 1, story: choice?.story ?? '', message: choice?.message ?? '',
    voiceId: choice?.voiceId ?? '', qrSide: choice?.qrSide === 'label' ? 'label' : 'back',
  };
}

function WaxLayers({ layers }: { layers: WaxLayer[] }) {
  return <div className={styles.wax} aria-label="Mặt cắt minh họa">{layers.map((layer, index) => {
    const color = getWaxColor(layer.waxColorId);
    return <div key={index} className={styles.waxBand} style={{ background: color?.hex ?? '#FAF8F2' }}>
      <span>{layers.length === 1 ? 'Một lớp sáp' : studioLayers[index]}</span>
      <strong>{getStudioScent(layer.scentId)?.name ?? 'Chưa chọn'} · {color?.name ?? 'Trắng sứ'}</strong>
    </div>;
  })}</div>;
}

export function CandleCustomizer({ scent, editId }: { scent: string; editId?: string }) {
  const cart = useCart();
  if (editId && !cart) return <p>Đang mở thiết kế trong giỏ…</p>;
  const edit = editId ? cart?.find(item => item.id === editId && item.selection?.kind === 'studio') : undefined;
  if (editId && !edit) return <p>Không tìm thấy thiết kế này. <Link href="/cart" className="text-link">Về giỏ hàng</Link></p>;
  return <Studio key={editId ?? scent} scent={scent} edit={edit} />;
}

function Studio({ scent, edit }: { scent: string; edit?: CartItem }) {
  const [design, setDesign] = useState(() => initialDesign(scent, edit));
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(!!edit);
  const [entry, setEntry] = useState<'memory'|'preference'|''>(edit ? 'preference' : '');
  const [family, setFamily] = useState('');
  const [mood, setMood] = useState('');
  const [avoid, setAvoid] = useState('');
  const [recommend, setRecommend] = useState(false);
  const [showVoice, setShowVoice] = useState(!!design.voiceId);
  const [lid, setLid] = useState(true);
  const [busy, setBusy] = useState(false);
  const [voiceBusy, setVoiceBusy] = useState(false);
  const [status, setStatus] = useState(() => {
    const previous = edit?.selection as StudioSelection | undefined;
    return previous && (previous.shape === 'low' || previous.packaging !== studioPackagingForEdit(previous.packaging))
      ? 'Thiết kế đã được chuyển sang dáng hũ và nhóm hộp hiện có. Hãy xem lại trước khi cập nhật giỏ.'
      : '';
  });
  const [error, setError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [memory, setMemory] = useState<{ key: string; result: VoiceQr }>();
  const [qrFailure, setQrFailure] = useState<{ key: string; message: string }>();
  const [qrRetry, setQrRetry] = useState(0);
  const [qrImage, setQrImage] = useState<{url:string;data:string}>();
  const voiceRequests = useRef(new Map<string, Promise<VoiceQr>>());
  const entryHeading = useRef<HTMLHeadingElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const qr = useRef<HTMLCanvasElement>(null);
  const router = useRouter();

  useEffect(() => { demoEvent('studio_start'); }, []);
  const glaze = studioGlazes.find(item => item.id === design.glaze) ?? studioGlazes[0];
  const pattern = getStudioPattern(design.pattern);
  const packaging = studioPackagingOptions.find(item=>item.id===design.packaging);
  const packageVariant = getStudioPackageVariant(design.packaging, design.packagingVariant);
  const packageLabel = packageVariant ? `${packaging?.name} – ${packageVariant.name}` : packaging?.name;
  const price = getStudioPrice(design.pattern, design.packaging);
  const validRecipe = isStudioRecipe(design.layers.map(layer => layer.scentId)) && design.layers.every(layer => getWaxColor(layer.waxColorId));
  const validJar = isStudioMotif(design.glaze, design.pattern);
  const valid = !!(validRecipe && validJar && packaging);
  const name = design.name.trim() || 'Dệt Hương';
  const voiceId = design.voiceId;
  const payload = JSON.stringify({ voiceId, name });
  const prior = edit?.selection as StudioSelection | undefined;
  const activeMemory = voiceId && memory?.key === payload ? memory.result : undefined;
  const qrError = qrFailure?.key === payload ? qrFailure.message : '';
  const memoryUrl = activeMemory?.url;
  const samples = [...new Set(design.layers.flatMap(layer => toSampleSlug(layer.scentId) || []))];
  const suggestions = studioSuggestions({
    story: entry==='memory'?design.story:undefined, family, mood, avoid, count: design.layers.length,
  });
  const tested = isTestedStudioRecipe(design.layers.map(layer=>layer.scentId));

  const getVoiceQr = useCallback((recording: string, title: string) => {
    const key = JSON.stringify({ voiceId: recording, name: title });
    const requests = voiceRequests.current;
    const existing = requests.get(key);
    if (existing) return existing;

    if (prior?.qrId && prior.name === title && prior.voiceId === recording && !prior.shareStory && (prior.qrVoiceOnly || !prior.message)) {
      return Promise.resolve({id:prior.qrId, url:new URL('/memory/'+prior.qrId, location.origin).href});
    }
    const request = (async () => {
      const response = await fetch('/api/memory', {
        method:'POST', headers:{'Content-Type':'application/json'}, body:key,
      });
      const result = await response.json();
      if (!response.ok || typeof result.id !== 'string') {
        throw new Error(result.error ?? 'Chưa tạo được mã QR.');
      }
      return {id:result.id, url:new URL('/memory/'+result.id, location.origin).href};
    })().catch((cause: unknown) => {
      requests.delete(key);
      throw cause;
    });
    requests.set(key, request);
    return request;
  }, [prior]);

  useEffect(() => {
    if (!voiceId || activeMemory) return;
    let active = true;
    // Wait for a name edit to settle. Repeated views and checkout reuse the same request.
    const timer = window.setTimeout(() => {
      void getVoiceQr(voiceId, name).then(result => {
        if (active) setMemory({ key: payload, result });
      }, (cause: unknown) => {
        if (active) setQrFailure({ key: payload, message:cause instanceof Error ? cause.message : 'Chưa tạo được mã QR.' });
      });
    }, 320);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [voiceId, name, activeMemory, payload, getVoiceQr, qrRetry]);

  useEffect(() => {
    if (!memoryUrl || step===0) return;
    const frame = requestAnimationFrame(() => {
      if (qr.current) setQrImage({ url: memoryUrl, data: qr.current.toDataURL() });
    });
    return () => cancelAnimationFrame(frame);
  }, [memoryUrl, step]);

  function startDesign() {
    setStarted(true);
    requestAnimationFrame(() => {
      const target = entryHeading.current ?? heading.current;
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:'start'});
    });
  }

  function update(changes: Partial<Design>) {
    setDesign(current => ({ ...current, ...changes }));
    setError('');
    setStatus('');
  }

  function go(target: number) {
    setStep(target);
    setError('');
    requestAnimationFrame(() => {
      heading.current?.focus({preventScroll:true});
      if (heading.current && (heading.current.getBoundingClientRect().top < 24 || heading.current.getBoundingClientRect().top > window.innerHeight)) {
        heading.current.scrollIntoView({block:'center'});
      }
    });
  }

  function saveDraft() {
    try {
      const draft: SavedDraft = {
        schemaVersion: 2, updatedAt: new Date().toISOString(), currentStep: step, layers: design.layers,
        entry: entry || undefined,
        glaze: design.glaze, pattern: design.pattern, placement: design.placement, qrSide: design.qrSide,
        packaging: design.packaging, packagingVariant: design.packagingVariant, quantity: design.quantity,
      };
      localStorage.setItem(draftKey, JSON.stringify(draft));
      setStatus('Đã lưu trên trình duyệt này.');
      demoEvent('draft_save');
    } catch { setError('Trình duyệt chưa lưu được bản nháp.'); }
  }

  function restore() {
    try {
      const raw = localStorage.getItem(draftKey);
      if (!raw) { setStatus('Chưa có bản nháp V2 trên trình duyệt này.'); return; }
      const draft = JSON.parse(raw) as SavedDraft;
      if (draft.schemaVersion !== 2 || !Array.isArray(draft.layers) || ![1,2,3].includes(draft.layers.length)) throw new Error('Draft invalid');
      const glazeId = studioGlazes.some(item => item.id === draft.glaze) ? draft.glaze : 'ivory';
      const layers = draft.layers.map(layer => ({ scentId: getStudioScent(layer.scentId)?.id ?? '', waxColorId: getWaxColor(layer.waxColorId)?.id ?? 'white' }));
      const motif = getStudioPattern(draft.pattern)?.id ?? 'plain';
      const packageId = studioPackagingForEdit(draft.packaging);
      setEntry(draft.entry === 'memory' ? 'memory' : 'preference');
      const quantity = Math.max(1, Math.min(99, Math.trunc(Number(draft.quantity)) || 1));
      const stepNumber = Math.max(0, Math.min(steps.length - 1, Math.trunc(Number(draft.currentStep)) || 0));
      setDesign({ ...initialDesign(scent), layers, glaze: glazeId, pattern: motif, packaging: packageId,
        packagingVariant: getStudioPackageVariant(packageId, draft.packagingVariant)?.id ??
          studioPackagingOptions.find(option => option.id === packageId)?.variants[0].id,
        placement: normalizeStickerPlacement(draft.placement), qrSide: draft.qrSide === 'label' ? 'label' : 'back', quantity });
      setShowVoice(false);
      setMemory(undefined);
      setQrFailure(undefined);
      setRecommend(false);
      setConfirmReset(false);
      go(stepNumber);
      const changed = layers.some((layer,i) => layer.scentId !== draft.layers[i].scentId || layer.waxColorId !== draft.layers[i].waxColorId) || motif !== draft.pattern || glazeId !== draft.glaze || packageId !== draft.packaging || draft.shape === 'low' || !isStudioRecipe(layers.map(layer => layer.scentId));
      setStatus(changed ? 'Đã mở bản nháp. Một số lựa chọn đã thay đổi. Hãy xem lại hương, màu và thiết kế.' : 'Đã mở bản nháp ở bước đã lưu.');
      demoEvent('draft_resume');
    } catch { setError('Không mở được bản nháp này.'); }
  }

  function editLayer(index: number, patch: Partial<WaxLayer>) {
    update({layers:design.layers.map((layer,i) => i===index ? { ...layer,...patch } : layer)});
    demoEvent(patch.waxColorId ? 'wax_color_select' : 'layer_edit');
  }

  function moveLayer(index: number, target: number) {
    const layers = [...design.layers];
    [layers[index], layers[target]] = [layers[target], layers[index]];
    update({ layers });
    demoEvent('layer_edit');
  }

  function selectRecipe(ids: string[]) {
    update({layers:ids.map(id => design.layers.find(layer => layer.scentId === id) ?? whiteLayer(id))});
    demoEvent('layer_edit');
  }

  async function finish(action: 'cart' | 'checkout') {
    if (busy || voiceBusy || !valid) return;
    setBusy(true); setError('');
    try {
      const recording = voiceId ? activeMemory ?? await getVoiceQr(voiceId,name) : undefined;
      if (recording) setMemory({key:payload,result:recording});
      const printedMessage = design.message.trim();
      const legacyQr = !voiceId && prior?.qrId && !prior.voiceId && !prior.qrVoiceOnly && prior.name===name
        && printedMessage===(prior.message ?? '') && (!prior.shareStory || design.story===prior.story) ? prior : undefined;
      const text = design.layers.map((layer,i) => (design.layers.length > 1 ? studioLayers[i]+': ' : '') + getStudioScent(layer.scentId)?.name + ' / ' + getWaxColor(layer.waxColorId)?.name);
      addToCart({
        id:'studio-'+crypto.randomUUID(), name, price, image:imageUrl('photo-1603006905003-be475563bc59',500),
        detail:['Dệt Hương 180 g',...text,glaze.name,pattern?.name,packageLabel].join(' · '),
        selection:{kind:'studio',name,story:legacyQr?.shareStory ? legacyQr.story : '',scents:design.layers.map(layer=>layer.scentId),
          layers:design.layers,glaze:design.glaze,pattern:design.pattern,placement:design.pattern==='plain'?undefined:design.placement,
          packaging:design.packaging,packagingVariant:packageVariant?.id,
          message:printedMessage || undefined,voiceId:voiceId || undefined,qrId:recording?.id ?? legacyQr?.qrId,
          shareStory:legacyQr?.shareStory,qrVoiceOnly:!!recording,qrSide:design.qrSide},
      }, design.quantity, edit?.id);
      demoEvent('studio_complete'); demoEvent('cart_add');
      router.push(action==='checkout'?'/checkout':'/cart');
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Chưa thể lưu thiết kế.'); }
    finally { setBusy(false); }
  }

  return <>
    <section id="bat-dau" className={styles.hero}>
      <h1><Image src="/mien-huong/brand/det-wordmark.webp" alt="Dệt Hương" width={520} height={145} priority/></h1>
      <p>Tự tay dệt nên miền hương mang dấu ấn riêng của bạn.</p>
      {!edit && <button type="button" className="btn" aria-expanded={started} aria-controls="det-huong-builder" onClick={startDesign}>Bắt đầu</button>}
    </section>
    <section id="det-huong-builder" className="container section" hidden={!started}>
    {started && (!entry ? <section className={styles.entry}>
    <h2 ref={entryHeading} tabIndex={-1}>Bạn muốn thiết kế hương thơm riêng theo cách nào?</h2>
    <div className={styles.controlRow}>
      <button className="btn" onClick={()=>{setEntry('memory');go(0)}}>Từ ký ức</button>
      <button className="btn btn-outline" onClick={()=>{setEntry('preference');go(0)}}>Theo sở thích</button>
    </div>
    <button type="button" className="text-link" onClick={restore}>Tiếp tục bản nháp</button>
    {status && <p role="status">{status}</p>}{error && <p role="alert">{error}</p>}
  </section> : <div className={styles.studio}>
    <nav className={styles.progress} aria-label="Các bước thiết kế"><ol>{steps.map(([label], index) =>
      <li key={label}><button type="button" aria-current={index===step?'step':undefined} disabled={busy || voiceBusy} onClick={()=>go(index)}><span>{index+1}</span>{label}</button></li>
    )}</ol></nav>
    <div className={styles.columns + ' v2-studio-columns'}>
      <aside className={styles.preview + ' v2-preview'} aria-label="Xem trước thiết kế">
        <Candle3D color={glaze.color} ink={glaze.ink} pattern={design.pattern} patternName={pattern?.name} sticker={pattern?.image}
          placement={design.placement} canPlace={step===2} onPlacementChange={placement=>setDesign(current=>({...current,placement}))}
          topColor={getWaxColor(design.layers[0].waxColorId)?.hex} lid={lid}
          coreColors={step===0 ? design.layers.map(layer=>getWaxColor(layer.waxColorId)?.hex ?? '#FAF8F2') : undefined}
          qr={step>0 && design.qrSide==='back' ? memoryUrl : undefined} qrPalette={glaze.qr}/>
        {activeMemory && step>0 && design.qrSide==='label' && <figure className={styles.detachedQr}>
          <QRCodeCanvas size={132} marginSize={4} value={activeMemory.url} title="Nhãn QR rời" /><figcaption>Nhãn QR rời</figcaption>
        </figure>}
        {step===0 ? <WaxLayers layers={design.layers}/> : <button type="button" className="option" onClick={()=>setLid(!lid)}>{lid?'Mở nắp xem mặt sáp':'Đậy nắp'}</button>}
        {activeMemory && step>0 && <details className={styles.qrBox}>
          <summary>Mở mã QR để quét</summary>
          <QRCodeCanvas ref={qr} size={336} value={activeMemory.url} marginSize={4} title="Mã QR lời nhắn giọng nói"/>
          <div className={styles.qrLinks}>
            <Link href={activeMemory.url} className="text-link" target="_blank" rel="noreferrer">Nghe lời nhắn QR</Link>
            {qrImage?.url===activeMemory.url&&<a className="text-link" href={qrImage.data} download="mien-huong-loi-nhan.png">Tải mã QR</a>}
          </div>
        </details>}
        <p className={styles.help}>Mô hình minh họa. Màu sắc thực tế có thể khác trên màn hình.</p>
        <div className="v2-preview-total"><strong>{name}</strong><span>180 g · {packageLabel}</span><strong>{formatPrice(price*design.quantity)}</strong></div>
        <div className="feedback-card-actions">
          <button className="btn" type="button" disabled={!valid||busy||voiceBusy} onClick={()=>void finish('cart')}><ShoppingBag size={16}/>{edit?'Cập nhật giỏ':'Thêm vào giỏ'}</button>
          {!edit && <button className="btn btn-outline" type="button" disabled={!valid||busy||voiceBusy} onClick={()=>void finish('checkout')}>Mua ngay</button>}
        </div>
      </aside>
      <section className={styles.panel} aria-labelledby="studio-step-heading">
        <div className={styles.stepHeading}><p className="eyebrow-light">Bước {step+1} / 6</p><h2 id="studio-step-heading" ref={heading} tabIndex={-1}>{steps[step][0]}</h2><p>{steps[step][1]}</p></div>
        <fieldset className={styles.fields} disabled={busy || voiceBusy && step!==3}>
        {step===0 && <>
          {!edit && <button type="button" className="text-link" onClick={()=>{setEntry('');setRecommend(false)}}>Đổi cách bắt đầu</button>}
          {entry==='memory' && <label>Ký ức của bạn (tùy chọn)<textarea maxLength={1500} value={design.story} onChange={event=>update({story:event.target.value})} placeholder="Ví dụ: Chiều ở nhà bà, thơm mùi bồ kết và vỏ bưởi."/></label>}
          {entry==='preference' && <div className="v2-quiz-fields"><label>Nhóm hương<select value={family} onChange={event=>setFamily(event.target.value)}><option value="">Tất cả</option>{scentFamilies.map(item=><option key={item}>{item}</option>)}</select></label><label>Cảm xúc<select value={mood} onChange={event=>setMood(event.target.value)}><option value="">Tất cả</option>{moods.map(item=><option key={item}>{item}</option>)}</select></label><label>Mùi muốn tránh<input maxLength={80} value={avoid} onChange={event=>setAvoid(event.target.value)}/></label></div>}
          <label>Số lớp nến<select value={design.layers.length} onChange={event=>{
            const count=Number(event.target.value);
            update({ layers:Array.from({length:count},(_,index)=>design.layers[index] ?? whiteLayer('')) });
          }}><option value={1}>1 lớp</option><option value={2}>2 lớp</option><option value={3}>3 lớp</option></select></label>
          <button type="button" className="btn btn-outline" onClick={()=>{setRecommend(true);demoEvent('recommendation_view')}}>Gợi ý công thức</button>
          {recommend && <div className="v2-recipe-list">{suggestions.length ? suggestions.map(recipe=><article className={styles.recommendation} key={recipe.id}><strong>{recipe.orderedScentIds.map(id=>getStudioScent(id)?.name).join(' → ')}</strong><p>{recipe.orderedScentIds.length===3?recipe.rationale:recipe.orderedScentIds.map(id=>getStudioScent(id)?.description).join(' ')}</p><button type="button" className="option" onClick={()=>selectRecipe(recipe.orderedScentIds)}>Dùng mùi này</button></article>) : <p>Chưa có công thức phù hợp. Hãy thử đổi nhóm hương hoặc mùi muốn tránh.</p>}</div>}
          {validRecipe && <p className={styles.help}>Sự phối hợp hương {tested?'đã':'chưa'} được kiểm nghiệm bởi Miên Hương.</p>}
          {design.layers.map((layer,index) => <section className="v2-layer" key={index}>
            <h3>{design.layers.length>1 ? studioLayers[index] : 'Mùi và màu sáp'}</h3>
            <label>Mùi<select value={layer.scentId} onChange={event=>editLayer(index,{scentId:event.target.value})}><option value="">Chọn mùi</option>{studioScents.map(item=><option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
            <fieldset className="v2-swatches"><legend>Màu sáp · {getWaxColor(layer.waxColorId)?.name ?? 'Chọn màu'}</legend>{waxColors.map(color=><button type="button" key={color.id} aria-label={color.name+' cho '+(design.layers.length>1?studioLayers[index]:'nến')} title={color.name} aria-pressed={layer.waxColorId===color.id} onClick={()=>editLayer(index,{waxColorId:color.id})}><span style={{background:color.hex}}/>{color.name}</button>)}</fieldset>
            {design.layers.length>1 && <div className={styles.controlRow}><button type="button" className="option" aria-label={'Đưa '+studioLayers[index]+' lên'} disabled={!index} onClick={()=>moveLayer(index,index-1)}><ArrowUp size={16}/></button><button type="button" className="option" aria-label={'Đưa '+studioLayers[index]+' xuống'} disabled={index===design.layers.length-1} onClick={()=>moveLayer(index,index+1)}><ArrowDown size={16}/></button></div>}
          </section>)}
          <Link className="text-link" onClick={saveDraft} href={'/cham-huong'+(samples.length?'?scents='+encodeURIComponent(samples.join(',')):'')}>Thử các mùi này trước</Link>
        </>}
        {step===1 && <div className="v2-swatches" role="group" aria-label="Màu men">{studioGlazes.map(item=><button type="button" key={item.id} aria-pressed={item.id===design.glaze} onClick={()=>update({glaze:item.id})}><span style={{background:item.color}}/>{item.name}</button>)}</div>}
        {step===2 && <>
          <div className={styles.stickerGrid} role="group" aria-label="Họa tiết hũ gốm">
            {studioPatterns.map(item=><button type="button" key={item.id} aria-pressed={item.id===design.pattern}
              onClick={()=>update({pattern:item.id===design.pattern?'plain':item.id,placement:defaultStickerPlacement})}>
              <Image src={item.image} alt="" width={110} height={110} sizes="(max-width: 700px) 26vw, 110px"/>
              <span>{item.name}</span>
            </button>)}
          </div>
          <div className={styles.controlRow}>
            <p className={styles.help} aria-live="polite">{design.pattern==='plain'?'Men trơn':`Đã chọn: ${pattern?.name}`}</p>
            {design.pattern!=='plain' && <button className="text-link" type="button" onClick={()=>update({pattern:'plain'})}>Bỏ họa tiết</button>}
          </div>
        </>}
        {step===3 && <>
          <label>Tên nến (tùy chọn)<input maxLength={30} value={design.name} onChange={event=>update({name:event.target.value})}/></label>
          <label>Lời nhắn trên thiệp (tối đa 200 ký tự)<textarea maxLength={200} value={design.message} onChange={event=>update({message:event.target.value})}/></label>
          {!showVoice && <button className="option" type="button" onClick={()=>setShowVoice(true)}>Ghi âm lời nhắn (tùy chọn)</button>}
          {showVoice && <><p className={styles.help}>Ai có mã QR hoặc đường dẫn đều có thể nghe bản ghi.</p>
            <VoiceGreeting voiceId={design.voiceId} onChange={id=>update({voiceId:id})} onBusy={setVoiceBusy}/>
            {voiceId && <><label>Vị trí mã QR<select value={design.qrSide} onChange={event=>update({qrSide:event.target.value==='label'?'label':'back'})}><option value="back">Mặt sau hũ</option><option value="label">Nhãn QR rời</option></select></label>
            {activeMemory ? <Link href={activeMemory.url} className="text-link" target="_blank" rel="noreferrer">Nghe thử từ mã QR</Link> : qrError
              ? <div><p className={styles.error} role="alert">{qrError}</p><button type="button" className="option" onClick={()=>{setQrFailure(undefined);setQrRetry(attempt=>attempt+1)}}>Thử tải mã QR lại</button></div>
              : <p className={styles.help} role="status">Đang chuẩn bị mã QR…</p>}</>}
          </>}
        </>}
        {step===4 && <div className={styles.packageGroups}>
          {studioPackagingOptions.map(item=><fieldset key={item.id} className={styles.packageGrid}>
            <legend>{item.name} · {item.price?'+'+formatPrice(item.price):formatPrice(0)}</legend>
            {item.variants.map((variant,index)=><label key={variant.id} className={styles.packageChoice}>
              <Image src={`/mien-huong/packaging/${variant.id}.webp`} alt="" width={320} height={240} sizes="(max-width: 700px) 40vw, 240px"/>
              <span><input type="radio" name="studio-package" checked={item.id===design.packaging && (packageVariant?.id===variant.id || !packageVariant && index===0)}
                onChange={()=>update({packaging:item.id,packagingVariant:variant.id})}/>
                <strong>{variant.name}</strong>
              </span>
            </label>)}
          </fieldset>)}
        </div>}
        {step===5 && <>
          <div className="v2-review"><div><strong>Hương và màu sáp</strong><WaxLayers layers={design.layers}/><button className="text-link" onClick={()=>go(0)}>Chỉnh sửa hương</button></div>
          <div><strong>Hũ gốm · 180 g</strong><p>{glaze.name} · {pattern?.name ?? 'Men trơn'}</p><div className={styles.controlRow}><button className="text-link" onClick={()=>go(1)}>Sửa men</button><button className="text-link" onClick={()=>go(2)}>Sửa họa tiết</button></div></div>
          <div><strong>{name}</strong><p>{design.message || 'Không thêm lời nhắn'}</p><button className="text-link" onClick={()=>go(3)}>Sửa thông điệp</button></div>
          <div><strong>{packageLabel ?? 'Chưa chọn hộp'}</strong><p>Giá nến {formatPrice(studioBasePrice)} · Phụ phí {formatPrice(packaging?.price ?? 0)}</p><button className="text-link" onClick={()=>go(4)}>Sửa hộp</button></div></div>
          <label>Số lượng<input type="number" min={1} max={99} value={design.quantity} onChange={event=>update({quantity:Math.min(99,Math.max(1,Math.trunc(Number(event.target.value))||1))})}/></label>
          {!valid && <p className={styles.error}>Hãy chỉnh lại hương, màu hoặc họa tiết trước khi thêm vào giỏ.</p>}
        </>}
        </fieldset>
        {error&&<p className={styles.error} role="alert">{error}</p>}{status&&<p className={styles.status} role="status">{status}</p>}
        <div className={styles.actions+' v2-studio-actions'}>
          <button className="option" type="button" disabled={step===0||busy||voiceBusy} onClick={()=>go(step-1)}>Quay lại</button>
          {step<5 ? <button className="btn" type="button" disabled={busy||voiceBusy} onClick={()=>go(step+1)}>Tiếp tục</button> : <button type="button" className="btn" disabled={!valid||busy||voiceBusy} onClick={()=>void finish('cart')}><ShoppingBag size={16}/>{busy?'Đang lưu…':edit?'Cập nhật giỏ':'Thêm vào giỏ'} · {formatPrice(price*design.quantity)}</button>}
        </div>
        <div className={styles.draft}>
          <button className="option" type="button" disabled={busy||voiceBusy} onClick={saveDraft}>Lưu bản nháp</button>
          {!edit && <><button className="text-link" type="button" disabled={busy||voiceBusy} onClick={restore}>Tiếp tục bản nháp</button><button className="text-link" type="button" disabled={busy||voiceBusy} onClick={()=>setConfirmReset(true)}>Tạo mới</button></>}
          {confirmReset && <div role="group" aria-label="Xác nhận tạo mới"><p>Tạo mới sẽ bỏ các thay đổi chưa lưu trên màn hình này.</p><button className="option" onClick={()=>{setDesign(initialDesign(''));setConfirmReset(false);setEntry('');setShowVoice(false);setMemory(undefined);setRecommend(false);go(0)}}>Tạo thiết kế mới</button><button className="option" onClick={()=>setConfirmReset(false)}>Giữ thiết kế</button></div>}
        </div>
      </section>
    </div>
  </div>)}
  </section>
  </>;
}
