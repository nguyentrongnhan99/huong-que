'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { ArrowDown, ArrowUp, ShoppingBag } from 'lucide-react';
import { addToCart, type CartItem, type CartSelection } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { demoEvent } from '@/lib/demo-events';
import { formatPrice, imageUrl } from '@/lib/data';
import { getPackaging, packagingOptions } from '@/lib/packaging';
import { moods, scentFamilies } from '@/lib/scent-profile';
import {
  canReplaceLayer, getStudioPrice, getStudioScent, getWaxColor, isStudioMotif, isStudioRecipe,
  studioBasePrice, studioGlazes, studioLayers, studioPatterns, studioScents, studioSuggestions,
  toSampleSlug, waxColors, type WaxLayer,
} from '@/lib/studio';
import { Candle3D } from './candle-3d';
import { VoiceGreeting } from './voice-greeting';
import styles from './memory-studio.module.css';

const steps = ['Hương và màu sáp', 'Chọn men', 'Thiết kế hũ', 'Gửi tâm tình', 'Gói quà', 'Ngắm lại'];
const draftKey = 'mien-huong-studio-draft-v2';
const whiteLayer = (scentId: string): WaxLayer => ({ scentId, waxColorId: 'white' });

type Design = {
  layers: WaxLayer[]; glaze: string; pattern: string; packaging: string; quantity: number;
  name: string; story: string; message: string; voiceId: string; shareStory: boolean;
  qrMode: 'none' | 'text' | 'audio'; qrSide: 'front' | 'back';
};
type SavedDraft = Pick<Design,'layers'|'glaze'|'pattern'|'packaging'|'quantity'> & {
  schemaVersion: 2; currentStep: number; updatedAt: string; recipeId?: string;
};
type StudioSelection = Extract<CartSelection,{kind:'studio'}>;

function initialDesign(scent: string, edit?: CartItem): Design {
  const choice = edit?.selection as StudioSelection | undefined;
  return {
    layers: choice?.layers ?? choice?.scents.map(whiteLayer) ?? [whiteLayer(scent)],
    glaze: choice?.glaze ?? 'ivory', pattern: choice?.pattern ?? 'plain',
    packaging: choice?.packaging ?? 'standard', name: choice?.name === 'Dệt Hương' ? '' : choice?.name ?? '',
    quantity: edit?.quantity ?? 1, story: choice?.story ?? '', message: choice?.message ?? '',
    voiceId: choice?.voiceId ?? '', shareStory: choice?.shareStory ?? false,
    qrMode: choice?.qrId ? choice.voiceId ? 'audio' : 'text' : 'none',
    qrSide: choice?.qrSide ?? 'back',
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
  const [entry, setEntry] = useState<'memory'|'preference'|'known'>(scent ? 'known' : 'preference');
  const [family, setFamily] = useState('');
  const [mood, setMood] = useState('');
  const [avoid, setAvoid] = useState('');
  const [recommend, setRecommend] = useState(false);
  const [view, setView] = useState<'jar'|'layers'>('jar');
  const [lid, setLid] = useState(true);
  const [busy, setBusy] = useState(false);
  const [voiceBusy, setVoiceBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [memory, setMemory] = useState<{ id: string; url: string; key: string }>();
  const [qrImage, setQrImage] = useState<{url:string;data:string}>();
  const heading = useRef<HTMLHeadingElement>(null);
  const qr = useRef<HTMLCanvasElement>(null);
  const router = useRouter();

  useEffect(() => { demoEvent('studio_start'); }, []);
  const glaze = studioGlazes.find(item => item.id === design.glaze) ?? studioGlazes[0];
  const pattern = studioPatterns.find(item => item.id === design.pattern);
  const packaging = getPackaging(design.packaging);
  const price = getStudioPrice(design.pattern, design.packaging);
  const validRecipe = isStudioRecipe(design.layers.map(layer => layer.scentId)) && design.layers.every(layer => getWaxColor(layer.waxColorId));
  const validJar = isStudioMotif(design.glaze, design.pattern);
  const valid = !!(validRecipe && validJar && packaging);
  const name = design.name.trim() || 'Dệt Hương';
  const sharing = design.qrMode !== 'none' && design.shareStory && !!design.story.trim();
  const voiceId = design.qrMode === 'audio' ? design.voiceId : '';
  const hasQr = design.qrMode !== 'none' && !!(design.message.trim() || voiceId || sharing);
  const payload = JSON.stringify({ name, message: design.message.trim(), voiceId, shareStory: sharing, story: sharing ? design.story.trim() : '' });
  const activeMemory = hasQr && memory?.key === payload ? memory : undefined;
  const memoryUrl = activeMemory?.url;
  const samples = [...new Set(design.layers.flatMap(layer => toSampleSlug(layer.scentId) || []))];
  const suggestions = studioSuggestions(entry === 'memory' ? { story: design.story } : entry === 'preference' ? { family, mood, avoid } : { anchor: design.layers[0].scentId });

  useEffect(() => {
    if (!memoryUrl) return;
    const frame = requestAnimationFrame(() => {
      if (qr.current) setQrImage({ url: memoryUrl, data: qr.current.toDataURL() });
    });
    return () => cancelAnimationFrame(frame);
  }, [memoryUrl, step]);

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
        recipeId: suggestions.find(recipe => recipe.orderedScentIds.every((id, index) => design.layers[index]?.scentId === id))?.id,
        glaze: design.glaze, pattern: design.pattern, packaging: design.packaging, quantity: design.quantity,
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
      if (draft.schemaVersion !== 2 || !Array.isArray(draft.layers) || ![1,3].includes(draft.layers.length)) throw new Error('Draft invalid');
      const glazeId = studioGlazes.some(item => item.id === draft.glaze) ? draft.glaze : 'ivory';
      const layers = draft.layers.map(layer => ({ scentId: getStudioScent(layer.scentId)?.id ?? '', waxColorId: getWaxColor(layer.waxColorId)?.id ?? 'white' }));
      const motif = isStudioMotif(glazeId,draft.pattern) ? draft.pattern : '';
      const packageId = getPackaging(draft.packaging)?.id ?? 'standard';
      setDesign({ ...initialDesign(scent), layers, glaze: glazeId, pattern: motif, packaging:packageId, quantity:Math.max(1,Math.min(99,Number(draft.quantity)||1)) });
      go(Math.max(0, Math.min(5, Number(draft.currentStep) || 0)));
      const changed = layers.some((layer,i) => layer.scentId !== draft.layers[i].scentId || layer.waxColorId !== draft.layers[i].waxColorId) || motif !== draft.pattern || glazeId !== draft.glaze || packageId !== draft.packaging || !isStudioRecipe(layers.map(layer => layer.scentId));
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

  async function finish(toCart: boolean) {
    if (!valid || busy || voiceBusy) return;
    setBusy(true); setError('');
    try {
      let created = activeMemory;
      const prior = edit?.selection as StudioSelection | undefined;
      if (hasQr && !created && prior?.qrId && prior.name === name && (prior.message ?? '') === design.message.trim() && (prior.voiceId ?? '') === voiceId && !!prior.shareStory === sharing && (!sharing || prior.story === design.story.trim())) {
        created = {id:prior.qrId,url:location.origin+'/memory/'+prior.qrId,key:payload};
        setMemory(created);
      }
      if (hasQr && !created) {
        const response = await fetch('/api/memory', { method:'POST', headers:{'Content-Type':'application/json'}, body:payload });
        const result = await response.json();
        if (!response.ok || typeof result.id !== 'string') throw Error(result.error ?? 'Chưa tạo được mã QR.');
        created = {id:result.id,url:new URL(result.path, location.origin).href,key:payload};
        setMemory(created);
      }
      if (!toCart) { setStatus('Mã QR đã sẵn sàng.'); return; }
      const text = design.layers.map((layer,i) => (design.layers.length > 1 ? studioLayers[i]+': ' : '') + getStudioScent(layer.scentId)?.name + ' / ' + getWaxColor(layer.waxColorId)?.name);
      addToCart({
        id:'studio-'+crypto.randomUUID(), name, price, image:imageUrl('photo-1603006905003-be475563bc59',500),
        detail:['Dệt Hương 180 g',...text,glaze.name,pattern?.name,packaging?.name].join(' · '),
        selection:{kind:'studio',name,story:sharing ? design.story.trim() : '',scents:design.layers.map(layer=>layer.scentId),
          layers:design.layers,glaze:design.glaze,pattern:design.pattern,packaging:design.packaging,
          message:design.message.trim() || undefined,voiceId:voiceId || undefined,qrId:created?.id,shareStory:sharing,qrSide:design.qrSide},
      }, design.quantity, edit?.id);
      demoEvent('studio_complete'); demoEvent('cart_add');
      router.push('/cart');
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Chưa thể lưu thiết kế.'); }
    finally { setBusy(false); }
  }

  return <div className={styles.studio}>
    <nav className={styles.progress} aria-label="Các bước thiết kế"><ol>{steps.map((label, index) =>
      <li key={label}><button type="button" aria-current={index===step?'step':undefined} disabled={busy || voiceBusy} onClick={()=>go(index)}><span>{index+1}</span>{label}</button></li>
    )}</ol></nav>
    <div className={styles.columns + ' v2-studio-columns'}>
      <aside className={styles.preview + ' v2-preview'} aria-label="Xem trước thiết kế">
        <div className="v2-preview-tabs" aria-label="Chế độ xem">
          <button className="option" aria-pressed={view==='jar'} onClick={()=>setView('jar')}>Thành phẩm</button>
          <button className="option" aria-pressed={view==='layers'} onClick={()=>setView('layers')}>Mặt cắt</button>
        </div>
        {view === 'jar' ? <><Candle3D color={glaze.color} ink={glaze.ink} pattern={design.pattern} name={name} topColor={getWaxColor(design.layers[0].waxColorId)?.hex ?? '#FAF8F2'} lid={lid} qr={qrImage?.url===memoryUrl ? qrImage?.data : undefined} qrSide={design.qrSide}/><button className="option" onClick={()=>setLid(!lid)}>{lid?'Mở nắp xem mặt sáp':'Đậy nắp'}</button></> : <WaxLayers layers={design.layers}/>}
        <p className={styles.help}>Mô hình minh họa. Màu sắc thực tế có thể khác trên màn hình.</p>
        <div className="v2-preview-total"><strong>{name}</strong><span>180 g · {packaging?.name}</span><strong>{formatPrice(price*design.quantity)}</strong></div>
      </aside>
      <section className={styles.panel} aria-labelledby="studio-step-heading">
        <div className={styles.stepHeading}><p className="eyebrow-light">Bước {step+1} / 6</p><h2 id="studio-step-heading" ref={heading} tabIndex={-1}>{steps[step]}</h2></div>
        <fieldset className={styles.fields} disabled={busy || voiceBusy && step!==3}>
        {step===0 && <>
          <div className={styles.controlRow}>{([['memory','Từ ký ức'],['preference','Theo sở thích'],['known','Từ mùi có sẵn']] as const).map(([id,label])=><button key={id} type="button" className="option" aria-pressed={entry===id} onClick={()=>{setEntry(id);setRecommend(false)}}>{label}</button>)}</div>
          {entry==='memory' && <label>Ký ức của bạn (tùy chọn)<textarea maxLength={1500} value={design.story} onChange={event=>update({story:event.target.value})} placeholder="Ví dụ: Chiều ở nhà bà, thơm mùi bồ kết và vỏ bưởi."/></label>}
          {entry==='preference' && <div className="v2-quiz-fields"><label>Nhóm hương<select value={family} onChange={event=>setFamily(event.target.value)}><option value="">Tất cả</option>{scentFamilies.map(item=><option key={item}>{item}</option>)}</select></label><label>Cảm xúc<select value={mood} onChange={event=>setMood(event.target.value)}><option value="">Tất cả</option>{moods.map(item=><option key={item}>{item}</option>)}</select></label><label>Mùi muốn tránh<input maxLength={80} value={avoid} onChange={event=>setAvoid(event.target.value)}/></label></div>}
          {entry==='known' && <label>Chọn mùi từ danh mục<select value={design.layers[0].scentId} onChange={event=>{selectRecipe([event.target.value]);setRecommend(false)}}><option value="">Chọn mùi</option>{studioScents.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label>}
          <div className={styles.controlRow}><button type="button" className="btn btn-outline" onClick={()=>{setRecommend(true);demoEvent('recommendation_view')}}>Gợi ý công thức</button><button type="button" className="option" onClick={()=>selectRecipe([design.layers[0].scentId])}>Giữ một mùi</button></div>
          {recommend && <div className="v2-recipe-list">{suggestions.length ? suggestions.map(recipe=><article className={styles.recommendation} key={recipe.id}><strong>{recipe.orderedScentIds.map(id=>getStudioScent(id)?.name).join(' → ')}</strong><p>{recipe.rationale}</p><button type="button" className="option" onClick={()=>{selectRecipe(recipe.orderedScentIds);setView('layers')}}>Dùng công thức này</button></article>) : <p>Chưa có công thức phù hợp. Bạn có thể đổi sở thích hoặc dùng một mùi.</p>}</div>}
          <p className={styles.help}>Các phối hợp ba tầng là minh họa và chưa được kiểm nghiệm đốt.</p>
          {design.layers.map((layer,index) => <section className="v2-layer" key={index}>
            <h3>{design.layers.length>1 ? studioLayers[index] : 'Mùi và màu sáp'}</h3>
            <label>Mùi<select value={layer.scentId} onChange={event=>editLayer(index,{scentId:event.target.value})}><option value="">Chọn mùi</option>{studioScents.map(item=><option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
            {design.layers.length===3 && <div className={styles.controlRow} aria-label={'Mùi tương thích cho '+studioLayers[index]}>{studioScents.filter(item=>item.id!==layer.scentId && canReplaceLayer(design.layers,index,item.id)).map(item=><button type="button" className="option" key={item.id} onClick={()=>editLayer(index,{scentId:item.id})}>Đổi sang {item.name}</button>)}</div>}
            <fieldset className="v2-swatches"><legend>Màu sáp · {getWaxColor(layer.waxColorId)?.name ?? 'Chọn màu'}</legend>{waxColors.map(color=><button type="button" key={color.id} aria-label={color.name+' cho '+(design.layers.length>1?studioLayers[index]:'nến')} title={color.name} aria-pressed={layer.waxColorId===color.id} onClick={()=>editLayer(index,{waxColorId:color.id})}><span style={{background:color.hex}}/>{color.name}</button>)}</fieldset>
            {design.layers.length===3 && <div className={styles.controlRow}><button type="button" className="option" aria-label={'Đưa '+studioLayers[index]+' lên'} disabled={!index} onClick={()=>moveLayer(index,index-1)}><ArrowUp size={16}/></button><button type="button" className="option" aria-label={'Đưa '+studioLayers[index]+' xuống'} disabled={index===2} onClick={()=>moveLayer(index,index+1)}><ArrowDown size={16}/></button></div>}
          </section>)}
          {!validRecipe && design.layers.length===3 && <p className={styles.error} role="status">Thứ tự này chưa được hỗ trợ. Chọn gợi ý ở tầng cần sửa hoặc áp dụng một công thức minh họa.</p>}
          <Link className="text-link" onClick={saveDraft} href={'/cham-huong'+(samples.length?'?scents='+encodeURIComponent(samples.join(',')):'')}>Thử các mùi này trước</Link>
        </>}
        {step===1 && <><p>Bảng men minh họa lấy cảm hứng từ gốm Bát Tràng.</p><div className="v2-swatches">{studioGlazes.map(item=><button type="button" key={item.id} aria-pressed={item.id===design.glaze} onClick={()=>{const ok=isStudioMotif(item.id,design.pattern);update({glaze:item.id,pattern:ok?design.pattern:''});if(!ok)setStatus('Họa tiết trước không có cho men này. Hãy chọn lại ở bước Thiết kế hũ.')}}><span style={{background:item.color}}/>{item.name}</button>)}</div></>}
        {step===2 && <><p>Chọn họa tiết trong các mẫu minh họa có sẵn cho men {glaze.name}.</p><div className={styles.controlRow}>{studioPatterns.filter(item=>isStudioMotif(design.glaze,item.id)).map(item=><button type="button" className="option" key={item.id} aria-pressed={item.id===design.pattern} onClick={()=>update({pattern:item.id})}>{item.name}</button>)}</div>{!validJar && <p role="status">Chọn lại họa tiết trước khi thêm nến vào giỏ.</p>}</>}
        {step===3 && <>
          <label>Tên nến (tùy chọn)<input maxLength={30} value={design.name} onChange={event=>update({name:event.target.value})}/></label>
          <label>Lời nhắn trên thiệp (tối đa 200 ký tự)<textarea maxLength={200} value={design.message} onChange={event=>update({message:event.target.value})}/></label>
          <label>Mã QR<select value={design.qrMode} onChange={event=>update({qrMode:event.target.value as Design['qrMode']})}><option value="none">Không QR</option><option value="text">Văn bản hoặc câu chuyện</option><option value="audio">Giọng nói</option></select></label>
          {design.qrMode==='audio' && <VoiceGreeting voiceId={design.voiceId} onChange={id=>update({voiceId:id})} onBusy={setVoiceBusy}/>}
          {design.qrMode!=='none' && <><p className={styles.help}>Ai có mã QR hoặc đường dẫn đều có thể xem nội dung. Trang này không có trong thư viện câu chuyện.</p>{design.story.trim() && <label className={styles.checkbox}><input type="checkbox" checked={design.shareStory} onChange={event=>update({shareStory:event.target.checked})}/> Thêm ký ức vào trang QR</label>}<label>Vị trí QR<select value={design.qrSide} onChange={event=>update({qrSide:event.target.value==='front'?'front':'back'})}><option value="back">Mặt sau</option><option value="front">Mặt trước</option></select></label></>}
        </>}
        {step===4 && <div className="v2-recipe-list">{packagingOptions.map(item=><label key={item.id} className="v2-package"><input type="radio" name="studio-package" checked={item.id===design.packaging} onChange={()=>update({packaging:item.id})}/><span><strong>{item.name}</strong><small>{item.description}</small></span><span>{item.price?'+'+formatPrice(item.price)+' · giá mô phỏng':'Đã gồm'}</span></label>)}</div>}
        {step===5 && <>
          <div className="v2-review"><div><strong>Hương và màu sáp</strong><WaxLayers layers={design.layers}/><button className="text-link" onClick={()=>go(0)}>Chỉnh sửa hương</button></div>
          <div><strong>Hũ gốm · 180 g</strong><p>{glaze.name} · {pattern?.name ?? 'Cần chọn lại'}</p><div className={styles.controlRow}><button className="text-link" onClick={()=>go(1)}>Sửa men</button><button className="text-link" onClick={()=>go(2)}>Sửa họa tiết</button></div></div>
          <div><strong>{name}</strong><p>{design.message || 'Không thêm lời nhắn'}</p><button className="text-link" onClick={()=>go(3)}>Sửa thông điệp</button></div>
          <div><strong>{packaging?.name ?? 'Chưa chọn hộp'}</strong><p>Giá nến {formatPrice(studioBasePrice)} · Phụ phí {formatPrice(packaging?.price ?? 0)}</p><button className="text-link" onClick={()=>go(4)}>Sửa hộp</button></div></div>
          <label>Số lượng<input type="number" min={1} max={99} value={design.quantity} onChange={event=>update({quantity:Math.min(99,Math.max(1,Math.trunc(Number(event.target.value))||1))})}/></label>
          {hasQr && !activeMemory && <button className="option" onClick={()=>void finish(false)}>Tạo QR xem trước</button>}
          {activeMemory && <div className={styles.qrBox}><QRCodeCanvas ref={qr} size={168} value={activeMemory.url} marginSize={4}/><Link href={activeMemory.url} className="text-link">Mở thông điệp QR</Link>{qrImage?.url===activeMemory.url&&<a className="text-link" href={qrImage.data} download="mien-huong-loi-nhan.png">Tải mã QR</a>}</div>}
          {!valid && <p className={styles.error}>Hãy chỉnh lại hương, màu hoặc họa tiết trước khi thêm vào giỏ.</p>}
        </>}
        </fieldset>
        {error&&<p className={styles.error} role="alert">{error}</p>}{status&&<p className={styles.status} role="status">{status}</p>}
        <div className={styles.actions+' v2-studio-actions'}>
          <button className="option" type="button" disabled={step===0||busy||voiceBusy} onClick={()=>go(step-1)}>Quay lại</button>
          {step<5 ? <button className="btn" type="button" disabled={busy||voiceBusy} onClick={()=>go(step+1)}>Tiếp tục</button> : <button type="button" className="btn" disabled={!valid||busy||voiceBusy} onClick={()=>void finish(true)}><ShoppingBag size={16}/>{busy?'Đang lưu…':edit?'Cập nhật giỏ':'Thêm vào giỏ'} · {formatPrice(price*design.quantity)}</button>}
        </div>
        <div className={styles.draft}>
          <button className="option" type="button" disabled={busy||voiceBusy} onClick={saveDraft}>Lưu bản nháp</button>
          {!edit && <><button className="text-link" type="button" disabled={busy||voiceBusy} onClick={restore}>Tiếp tục bản nháp</button><button className="text-link" type="button" disabled={busy||voiceBusy} onClick={()=>setConfirmReset(true)}>Tạo mới</button></>}
          {confirmReset && <div role="group" aria-label="Xác nhận tạo mới"><p>Tạo mới sẽ bỏ các thay đổi chưa lưu trên màn hình này.</p><button className="option" onClick={()=>{setDesign(initialDesign(''));setConfirmReset(false);setMemory(undefined);setRecommend(false);go(0)}}>Tạo thiết kế mới</button><button className="option" onClick={()=>setConfirmReset(false)}>Giữ thiết kế</button></div>}
        </div>
      </section>
    </div>
  </div>;
}
