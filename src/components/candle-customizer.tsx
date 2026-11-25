'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, QrCode, RotateCcw, ShoppingBag } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { addToCart } from '@/lib/cart';
import { formatPrice, imageUrl } from '@/lib/data';
import { getPackaging, packagingOptions } from '@/lib/packaging';
import {
  getStudioPrice, getStudioScent, isStudioRecipe, recommendStudioScents,
  studioGlazes, studioLayers, studioPatterns, studioScents,
} from '@/lib/studio';
import { Candle3D } from './candle-3d';
import { VoiceGreeting } from './voice-greeting';
import styles from './memory-studio.module.css';

const steps = ['Kể ký ức', 'Chọn hương', 'Xếp tầng sáp', 'Thiết kế hũ', 'Gửi lời nhắn', 'Bao bì và xem lại'];
const draftKey = 'mien-huong-studio-draft-v1';

type MessageMode = 'none' | 'text' | 'audio';
type Design = {
  story: string;
  scents: string[];
  glaze: string;
  pattern: string;
  name: string;
  mode: MessageMode;
  message: string;
  voiceId: string;
  shareStory: boolean;
  qrSide: 'front' | 'back';
  packaging: string;
};

const initialDesign: Design = {
  story: '', scents: ['', '', ''], glaze: 'ivory', pattern: 'plain', name: '',
  mode: 'none', message: '', voiceId: '', shareStory: false, qrSide: 'back', packaging: 'standard',
};

type Memory = { id: string; url: string; key: string };

function WaxLayers({ scents }: { scents: string[] }) {
  return (
    <div className={styles.wax} aria-label="Sơ đồ ba lớp sáp từ trên xuống dưới">
      {studioLayers.map((layer, index) => {
        const scent = getStudioScent(scents[index]);
        return <div className={styles.waxBand} key={layer.name} style={{ backgroundColor: scent?.color || '#eee8d8' }}>
          <span>{layer.name}</span><strong>{scent?.name || 'Chưa chọn'}</strong>
        </div>;
      })}
    </div>
  );
}

export function CandleCustomizer() {
  const [design, setDesign] = useState<Design>(initialDesign);
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [added, setAdded] = useState(false);
  const [lid, setLid] = useState(false);
  const [voiceBusy, setVoiceBusy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [memory, setMemory] = useState<Memory | null>(null);
  const [qrImage, setQrImage] = useState<{ url: string; data: string } | null>(null);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const qrCanvas = useRef<HTMLCanvasElement>(null);
  const action = useRef(false);

  const name = design.name.trim() || 'Dệt Hương';
  const glaze = studioGlazes.find(item => item.id === design.glaze) || studioGlazes[0];
  const pattern = studioPatterns.find(item => item.id === design.pattern) || studioPatterns[0];
  const packaging = getPackaging(design.packaging);
  const price = getStudioPrice(design.pattern, design.packaging);
  const recommendations = recommendStudioScents(design.story);
  const message = design.mode === 'text' ? design.message.trim() : '';
  const voiceId = design.mode === 'audio' ? design.voiceId : '';
  const shareStory = design.shareStory && !!design.story.trim();
  const hasMemory = !!(message || voiceId || shareStory);
  const memoryPayload = { name, message, voiceId, shareStory, story: shareStory ? design.story.trim() : '' };
  const memoryKey = JSON.stringify(memoryPayload);
  const currentMemory = hasMemory && memory?.key === memoryKey ? memory : null;
  const memoryUrl = currentMemory?.url;
  const busy = voiceBusy || submitting;

  useEffect(() => {
    if (!memoryUrl) return;
    const frame = requestAnimationFrame(() => {
      if (qrCanvas.current) setQrImage({ url: memoryUrl, data: qrCanvas.current.toDataURL() });
    });
    return () => cancelAnimationFrame(frame);
  }, [memoryUrl]);

  function update(changes: Partial<Design>) {
    setDesign(previous => ({ ...previous, ...changes }));
    setError('');
    setStatus('');
    setAdded(false);
  }

  function go(target: number) {
    if (busy || step === target) return;
    setError('');
    setStatus('');
    setFurthest(previous => Math.max(previous, target));
    setStep(target);
    requestAnimationFrame(() => {
      const heading = stepHeading.current;
      heading?.focus({ preventScroll: true });
      if (heading && heading.getBoundingClientRect().top < 72) heading.scrollIntoView({ block: 'center' });
    });
  }

  function invalidThrough(end: number) {
    if (end >= 1 && !isStudioRecipe(design.scents)) {
      return { stage: 1, message: 'Hãy chọn đủ ba mùi khác nhau trong thư viện.' };
    }
    if (end >= 3 && !design.name.trim()) {
      return { stage: 3, message: 'Hãy đặt một tên riêng cho cây nến.' };
    }
    if (end >= 4 && design.mode === 'text' && !message) {
      return { stage: 4, message: 'Hãy viết lời nhắn hoặc chọn “Không thêm”.' };
    }
    if (end >= 4 && design.mode === 'audio' && !voiceId) {
      return { stage: 4, message: 'Hãy ghi âm, tải tệp lên hoặc chọn “Không thêm”.' };
    }
    return null;
  }

  function validate(end: number) {
    const invalid = invalidThrough(end);
    if (!invalid) return true;
    go(invalid.stage);
    setError(invalid.message);
    return false;
  }

  function next() {
    if (validate(step)) go(step + 1);
  }

  function moveLayer(index: number, direction: -1 | 1) {
    const other = index + direction;
    if (other < 0 || other >= 3) return;
    const scents = [...design.scents];
    [scents[index], scents[other]] = [scents[other], scents[index]];
    update({ scents });
  }

  function saveDesign() {
    try {
      localStorage.setItem(draftKey, JSON.stringify(design));
      setStatus('Đã lưu bản thiết kế trên trình duyệt này.');
    } catch {
      setError('Trình duyệt không lưu được bản thiết kế.');
    }
  }

  function restoreDesign() {
    try {
      const saved = JSON.parse(localStorage.getItem(draftKey) || 'null') as Partial<Design> | null;
      if (!saved) {
        setStatus('Chưa có bản thiết kế nào được lưu trên trình duyệt này.');
        return;
      }
      const draft = { ...initialDesign, ...saved };
      if (!Array.isArray(draft.scents) || draft.scents.length !== 3
        || !draft.scents.every(id => id === '' || !!getStudioScent(id))
        || !studioGlazes.some(item => item.id === draft.glaze)
        || !studioPatterns.some(item => item.id === draft.pattern)
        || !getPackaging(draft.packaging)
        || !['none', 'text', 'audio'].includes(draft.mode)) throw new Error('Invalid draft');
      update(draft);
      go(0);
      setStatus('Đã mở bản thiết kế đã lưu.');
    } catch {
      setError('Không mở được bản thiết kế đã lưu.');
    }
  }

  async function prepareMemory() {
    if (!hasMemory) return null;
    if (currentMemory) return currentMemory;
    const response = await fetch('/api/memory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: memoryKey,
    });
    const result = await response.json();
    if (!response.ok || typeof result.id !== 'string' || typeof result.path !== 'string') {
      throw new Error(result.error || 'Chưa tạo được mã QR. Hãy thử lại.');
    }
    const created = { id: result.id, url: new URL(result.path, location.origin).href, key: memoryKey };
    setMemory(created);
    return created;
  }

  async function confirm(toCart: boolean) {
    if (busy || action.current || !validate(4)) return;
    action.current = true;
    setSubmitting(true);
    setError('');
    setStatus('');
    try {
      const memory = await prepareMemory();
      if (!toCart) {
        setStatus('Mã QR đã sẵn sàng. Bạn có thể mở hoặc tải mã bên dưới.');
        return;
      }
      const detail = [
        'Dệt Hương · 180g',
        ...studioLayers.map((layer, index) => `${layer.name}: ${getStudioScent(design.scents[index])?.name}`),
        glaze.name, pattern.name, packaging?.name,
      ].filter(Boolean).join(' · ');
      addToCart({
        id: `studio-${crypto.randomUUID()}`,
        name,
        price,
        image: imageUrl('photo-1603006905003-be475563bc59', 500),
        detail,
        selection: {
          kind: 'studio', name, story: design.story.trim(), scents: design.scents, glaze: glaze.id, pattern: pattern.id,
          packaging: design.packaging, message: message || undefined, voiceId: voiceId || undefined,
          qrId: memory?.id, shareStory, qrSide: memory ? design.qrSide : undefined,
        },
      });
      setAdded(true);
      setStatus('Đã thêm cây nến vào giỏ hàng.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Có lỗi khi lưu thiết kế. Hãy thử lại.');
    } finally {
      action.current = false;
      setSubmitting(false);
    }
  }

  return (
    <div className={styles.studio}>
      <div className={styles.progress}>
        <ol aria-label="Các bước thiết kế">
          {steps.map((label, index) => <li key={label}>
            <button type="button" aria-current={index === step ? 'step' : undefined} disabled={busy || index > furthest}
              onClick={() => { if (index < step || validate(index - 1)) go(index); }}>
              <span>{index + 1}</span>{label}
            </button>
          </li>)}
        </ol>
      </div>

      <div className={styles.columns}>
        <section className={styles.panel} aria-labelledby="studio-step-heading">
          <div className={styles.stepHeading}>
            <div className="eyebrow-light">Bước {step + 1} / {steps.length}</div>
            <h2 id="studio-step-heading" ref={stepHeading} tabIndex={-1}>{steps[step]}</h2>
          </div>

          {step === 0 && (
            <div className={styles.fields}>
              <p>Đó có thể là một người, một căn nhà hay một buổi chiều bạn vẫn nhớ. Kể lại đôi điều để nhận gợi ý mùi, hoặc tiếp tục và tự chọn.</p>
              <label htmlFor="studio-story">Câu chuyện của bạn <span className={styles.help}>(không bắt buộc)</span></label>
              <textarea id="studio-story" rows={6} value={design.story} maxLength={1000}
                placeholder="Ví dụ: Chiều ở nhà bà, mùi bồ kết nướng, vỏ bưởi và đồ gỗ cũ…"
                onChange={event => update({ story: event.target.value })} />
              <span className={styles.help}>{design.story.length}/1.000 ký tự</span>
            </div>
          )}

          {step === 1 && (
            <div className={styles.fields}>
              <p>Chọn ba mùi khác nhau. Bạn sẽ sắp xếp chúng thành ba lớp sáp ở bước tiếp theo.</p>
              {design.story.trim() && recommendations.length === 3 && (
                <div className={styles.recommendation}>
                  <h3>{recommendations.some(item => item.matches.length) ? 'Gợi ý từ ký ức của bạn' : 'Gợi ý để bắt đầu'}</h3>
                  <p>{recommendations.map(item => item.scent.name).join(' · ')}</p>
                  <button type="button" className="option"
                    onClick={() => update({ scents: recommendations.map(item => item.scent.id) })}>Dùng ba mùi gợi ý</button>
                </div>
              )}
              {studioLayers.map((_, index) => (
                <div className={styles.fields} key={index}>
                  <label htmlFor={`studio-scent-${index}`}>Mùi {index + 1}</label>
                  <select id={`studio-scent-${index}`} value={design.scents[index]} onChange={event => {
                    const scents = [...design.scents];
                    scents[index] = event.target.value;
                    update({ scents });
                  }}>
                    <option value="">Chọn một mùi</option>
                    {studioScents.map(scent => <option key={scent.id} value={scent.id}
                      disabled={design.scents.some((id, position) => position !== index && id === scent.id)}>{scent.name}</option>)}
                  </select>
                  {getStudioScent(design.scents[index]) && <p className={styles.help}>{getStudioScent(design.scents[index])?.description}</p>}
                </div>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className={styles.fields}>
              <p>Đặt hương mở đầu ở trên cùng và hương kết thúc ở dưới cùng. Dùng mũi tên để thay đổi thứ tự.</p>
              <ol className={styles.layerList}>
                {studioLayers.map((layer, index) => (
                  <li key={layer.name}>
                    <div><span>{layer.name} · {layer.role}</span><strong>{getStudioScent(design.scents[index])?.name}</strong></div>
                    <div className={styles.controlRow}>
                      <button type="button" className="option" disabled={index === 0}
                        aria-label={`Đưa ${getStudioScent(design.scents[index])?.name} lên`} onClick={() => moveLayer(index, -1)}><ArrowUp size={16} /></button>
                      <button type="button" className="option" disabled={index === 2}
                        aria-label={`Đưa ${getStudioScent(design.scents[index])?.name} xuống`} onClick={() => moveLayer(index, 1)}><ArrowDown size={16} /></button>
                    </div>
                  </li>
                ))}
              </ol>
              <p className={styles.help}>Đây là ba lớp sáp trong một hũ. Màu lớp sáp trong bản xem trước dùng để minh họa thứ tự.</p>
            </div>
          )}

          {step === 3 && (
            <div className={styles.fields}>
              <label htmlFor="studio-name">Tên cây nến</label>
              <input id="studio-name" value={design.name} maxLength={48} placeholder="Ví dụ: Chiều ở nhà bà"
                onChange={event => update({ name: event.target.value })} />
              <fieldset>
                <legend>Màu men</legend>
                <div className={styles.swatches}>
                  {studioGlazes.map(item => (
                    <button type="button" key={item.id} aria-pressed={design.glaze === item.id} onClick={() => update({ glaze: item.id })}>
                      <span style={{ backgroundColor: item.color, color: item.ink }}>
                        {design.glaze === item.id && <Check size={18} aria-hidden="true" />}
                      </span>
                      {item.name}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label htmlFor="studio-pattern">Họa tiết</label>
              <select id="studio-pattern" value={design.pattern} onChange={event => update({ pattern: event.target.value })}>
                {studioPatterns.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </div>
          )}

          {step === 4 && (
            <div className={styles.fields}>
              <p>Gửi một lời nhắn qua mã QR riêng. Chỉ chia sẻ mã với người bạn muốn gửi lời nhắn.</p>
              <fieldset disabled={voiceBusy}>
                <legend>Hình thức lời nhắn</legend>
                <div className={styles.radioPills}>
                  {([['none', 'Không thêm'], ['text', 'Viết lời nhắn'], ['audio', 'Ghi âm hoặc tải tệp']] as const).map(([value, label]) => (
                    <label key={value}><input type="radio" name="studio-message-mode" value={value} checked={design.mode === value}
                      onChange={() => update({ mode: value })} />{label}</label>
                  ))}
                </div>
              </fieldset>
              {design.mode === 'text' && <div className={styles.fields}>
                <label htmlFor="studio-message">Lời nhắn dành cho người nhận</label>
                <textarea id="studio-message" rows={4} maxLength={500} value={design.message}
                  onChange={event => update({ message: event.target.value })} />
              </div>}
              {design.mode === 'audio' && <VoiceGreeting voiceId={design.voiceId} onChange={id => update({ voiceId: id })} onBusy={setVoiceBusy} />}
              {design.story.trim() && <label className={styles.checkbox}>
                <input type="checkbox" checked={design.shareStory} onChange={event => update({ shareStory: event.target.checked })} />
                Cho người quét QR đọc câu chuyện ở bước đầu
              </label>}
              {hasMemory && <label className={styles.fields}>Vị trí QR
                <select value={design.qrSide} onChange={event => update({ qrSide: event.target.value === 'front' ? 'front' : 'back' })}>
                  <option value="back">Mặt sau hũ</option><option value="front">Mặt trước hũ</option>
                </select>
              </label>}
            </div>
          )}

          {step === 5 && (
            <div className={styles.fields}>
              <fieldset>
                <legend>Chọn hộp cho cây nến</legend>
                <div className={styles.packages}>
                  {packagingOptions.map(item => (
                    <label key={item.id} className={styles.package}>
                      <input type="radio" name="studio-packaging" value={item.id} checked={design.packaging === item.id}
                        onChange={() => update({ packaging: item.id })} />
                      <span><strong>{item.name}</strong><span className={styles.help}>{item.description}</span></span>
                      <span className={styles.packagePrice}>{item.price ? `+${formatPrice(item.price)}` : 'Đã bao gồm'}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <dl className={styles.details}>
                <div><dt>Tên cây nến</dt><dd>{name}</dd></div>
                <div><dt>Hũ gốm</dt><dd>{glaze.name} · {pattern.name}</dd></div>
                <div><dt>Bao bì</dt><dd>{packaging?.name}</dd></div>
                <div><dt>Thông điệp</dt><dd>{message || (voiceId ? 'Một đoạn ghi âm' : shareStory ? 'Câu chuyện của bạn' : 'Không thêm')}</dd></div>
                {shareStory && (message || voiceId) && <div><dt>Câu chuyện</dt><dd>Chia sẻ với người quét mã</dd></div>}
                {hasMemory && <div><dt>Vị trí QR</dt><dd>{design.qrSide === 'front' ? 'Mặt trước hũ' : 'Mặt sau hũ'}</dd></div>}
                <div className={styles.total}><dt>Tổng giá demo</dt><dd>{formatPrice(price)}</dd></div>
              </dl>
              {voiceId && <audio controls preload="metadata" aria-label="Nghe lại lời nhắn" src={`/api/voice/${voiceId}`} />}
              {hasMemory && !currentMemory && (
                <button type="button" className="option" disabled={busy} onClick={() => void confirm(false)}>
                  <QrCode size={16} /> {submitting ? 'Đang lưu thiết kế…' : 'Tạo QR để xem trước'}
                </button>
              )}
              {currentMemory && (
                <div className={styles.qrLinks}>
                  <a className="text-link" href={currentMemory.url} target="_blank" rel="noreferrer">Mở trang lời nhắn <ArrowRight size={14} /></a>
                  {qrImage?.url === currentMemory.url && <a className="text-link" href={qrImage.data} download="mien-huong-loi-nhan.png">Tải mã QR</a>}
                </div>
              )}
            </div>
          )}

          {error && <p className={styles.error} role="alert">{error}</p>}
          {status && <p className={styles.status} role="status">{status}</p>}
          <div className={styles.actions}>
            {step > 0 && <button type="button" className="option" disabled={busy} onClick={() => go(step - 1)}><ArrowLeft size={16} /> Quay lại</button>}
            {step < steps.length - 1
              ? <button type="button" className="btn" disabled={busy} onClick={next}>Tiếp tục <ArrowRight size={16} /></button>
              : added ? <Link className="btn" href="/cart">Xem giỏ hàng <ArrowRight size={16} /></Link>
                : <button type="button" className="btn" disabled={busy} onClick={() => void confirm(true)}>
                  <ShoppingBag size={16} /> {submitting ? 'Đang lưu thiết kế…' : 'Thêm vào giỏ'}
                </button>}
          </div>

          <div className={styles.draft}>
            <button type="button" className="text-link" disabled={busy} onClick={saveDesign}>Lưu bản thiết kế</button>
            <button type="button" className="text-link" disabled={busy} onClick={restoreDesign}><RotateCcw size={14} /> Mở bản đã lưu</button>
          </div>
        </section>

        <aside className={styles.preview} aria-label="Xem trước mẫu nến">
          <div className={styles.previewBar}>
            <span className="eyebrow-light">Dệt Hương · 180g</span>
            <button type="button" className="text-link" aria-pressed={lid} onClick={() => setLid(value => !value)}>{lid ? 'Mở nắp' : 'Đậy nắp'}</button>
          </div>
          <Candle3D color={glaze.color} ink={glaze.ink} pattern={pattern.id} name={name}
            topColor={getStudioScent(design.scents[0])?.color} lid={lid}
            qr={qrImage?.url === memoryUrl ? qrImage?.data : undefined} qrSide={design.qrSide} />
          <div className={styles.previewInfo}>
            <div><strong>{name}</strong><p className={styles.help}>{glaze.name} · {pattern.name}</p></div>
            <span>{formatPrice(price)}</span>
          </div>
          <WaxLayers scents={design.scents} />
          {memoryUrl && <figure className={styles.qrFigure}>
            <QRCodeCanvas ref={qrCanvas} value={memoryUrl} size={136} level="M" marginSize={4} aria-label="Mã QR của lời nhắn" />
            <figcaption>
              <strong>QR lời nhắn cá nhân</strong>
              <span className={styles.help}>{design.qrSide === 'front' ? 'Mặt trước' : 'Mặt sau'} · Quét mã để mở lời nhắn.</span>
            </figcaption>
          </figure>}
        </aside>
      </div>
    </div>
  );
}
