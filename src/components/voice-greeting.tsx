'use client';

import { useText } from '@/components/locale-provider';
import { useEffect, useRef, useState } from 'react';
import { Mic, Upload } from 'lucide-react';
import { toPortableWav } from '@/lib/portable-audio';
import styles from './memory-studio.module.css';

const recordingLimit = 29;
const maxSourceBytes = 12 * 1024 * 1024;
type VoicePhase = 'idle' | 'asking' | 'recording' | 'saving';

type Props = {
  voiceId: string;
  onChange: (voiceId: string) => void;
  onBusy: (busy: boolean) => void;
};

export function VoiceGreeting({ voiceId, onChange, onBusy }: Props) {
  const t = useText();
  const [phase, setPhase] = useState<VoicePhase>('idle');
  const [status, setStatus] = useState('');
  const [seconds, setSeconds] = useState(0);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const clock = useRef<ReturnType<typeof setInterval> | null>(null);
  const stopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const upload = useRef<AbortController | null>(null);
  const alive = useRef(false);

  function releaseDevice() {
    if (clock.current) clearInterval(clock.current);
    if (stopTimer.current) clearTimeout(stopTimer.current);
    clock.current = null;
    stopTimer.current = null;
    stream.current?.getTracks().forEach(track => track.stop());
    stream.current = null;
  }

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      upload.current?.abort();
      if (recorder.current) {
        recorder.current.onstop = null;
        if (recorder.current.state === 'recording') recorder.current.stop();
      }
      releaseDevice();
    };
  }, []);

  function finish() {
    if (!alive.current) return;
    onBusy(false);
    setPhase('idle');
  }

  async function save(blob: Blob, fromFile = false) {
    if (!blob.size) {
      setStatus('Không thu được âm thanh. Vui lòng thử lại.');
      finish();
      return;
    }
    const controller = new AbortController();
    upload.current = controller;
    setPhase('saving');
    setStatus('Đang chuẩn bị đoạn ghi âm…');
    try {
      const wav = await toPortableWav(blob, fromFile ? { maxSourceDuration: recordingLimit } : undefined);
      if (controller.signal.aborted) return;
      const form = new FormData();
      form.append('audio', wav, 'loi-nhan.wav');
      const response = await fetch('/api/voice', { method: 'POST', body: form, signal: controller.signal });
      const result = await response.json();
      if (!response.ok || !/^[a-f0-9]{48}$/.test(result.id)) {
        throw new Error(result.error || 'Không lưu được đoạn ghi âm.');
      }
      if (!alive.current) return;
      onChange(result.id);
      setStatus('Đã lưu đoạn ghi âm. Bạn có thể nghe lại bên dưới.');
    } catch (error) {
      if (!controller.signal.aborted && alive.current) {
        setStatus(error instanceof DOMException && error.name === 'EncodingError'
          ? 'Không đọc được tệp âm thanh. Hãy thử tệp MP3, WAV hoặc M4A.'
          : error instanceof Error ? error.message : 'Không lưu được đoạn ghi âm.');
      }
    } finally {
      if (upload.current === controller) upload.current = null;
      finish();
    }
  }

  async function start() {
    if (phase !== 'idle') return;
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setStatus('Trình duyệt chưa hỗ trợ ghi âm. Bạn vẫn có thể tải tệp âm thanh lên.');
      return;
    }
    onBusy(true);
    setPhase('asking');
    setStatus('Đang chờ quyền sử dụng micro…');
    try {
      const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) {
        audioStream.getTracks().forEach(track => track.stop());
        return;
      }
      stream.current = audioStream;
      const mediaRecorder = new MediaRecorder(audioStream);
      recorder.current = mediaRecorder;
      const chunks: BlobPart[] = [];
      mediaRecorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      mediaRecorder.onstop = () => {
        releaseDevice();
        if (alive.current) void save(new Blob(chunks, { type: mediaRecorder.mimeType || 'audio/webm' }));
      };
      mediaRecorder.onerror = () => {
        mediaRecorder.onstop = null;
        releaseDevice();
        setStatus('Micro bị gián đoạn. Bạn có thể ghi âm lại hoặc tải tệp lên.');
        finish();
      };
      mediaRecorder.start();
      setPhase('recording');
      setSeconds(0);
      setStatus('Đang ghi âm. Bản ghi sẽ tự dừng sau 29 giây.');
      const startedAt = performance.now();
      clock.current = setInterval(() => setSeconds(Math.min(recordingLimit, Math.floor((performance.now() - startedAt) / 1000))), 250);
      stopTimer.current = setTimeout(() => {
        if (mediaRecorder.state === 'recording') mediaRecorder.stop();
      }, recordingLimit * 1000);
    } catch {
      releaseDevice();
      if (alive.current) setStatus('Không mở được micro. Hãy kiểm tra quyền sử dụng micro hoặc tải tệp lên.');
      finish();
    }
  }

  function uploadFile(file: File | undefined) {
    if (!file || phase !== 'idle') return;
    if (file.size > maxSourceBytes) {
      setStatus('Hãy chọn một tệp âm thanh nhỏ hơn 12 MB.');
      return;
    }
    onBusy(true);
    void save(file, true);
  }

  return (
    <div className={styles.voice}>
      <div className={styles.controlRow}>
        {phase === 'recording' ? (
          <button type="button" className="btn" onClick={() => {
            if (recorder.current?.state === 'recording') recorder.current.stop();
          }}>{t("Dừng ·") + " "}{seconds} / {recordingLimit}{" " + t("giây")}</button>
        ) : (
          <button type="button" className="option" disabled={phase !== 'idle'} onClick={start}>
            <Mic size={16} aria-hidden="true" /> {voiceId ? t("Ghi âm lại") : t("Ghi âm")}
          </button>
        )}
        <button type="button" className="option" disabled={phase !== 'idle'} onClick={() => input.current?.click()}>
          <Upload size={16} aria-hidden="true" />{" " + t("Tải tệp lên")}</button>
        <input ref={input} type="file" accept="audio/*,.m4a,.mp3,.wav,.ogg,.webm" hidden aria-label={t("Tệp âm thanh")}
          onChange={event => { uploadFile(event.target.files?.[0]); event.target.value = ''; }} />
        {voiceId && <button type="button" className="text-link" disabled={phase !== 'idle'} onClick={() => {
          onChange('');
          setStatus('Đã bỏ đoạn ghi âm khỏi thiết kế.');
        }}>{t("Bỏ bản ghi")}</button>}
      </div>
      <p className={styles.help}>{t("Tối đa 29 giây. Mã QR sẽ hiện ở vị trí bạn chọn sau khi âm thanh được lưu.")}</p>
      {status && <p className={styles.help} role="status">{t(status)}</p>}
      {voiceId && <audio controls preload="metadata" aria-label={t("Nghe lại lời nhắn")} src={`/api/voice/${voiceId}`} />}
    </div>
  );
}
