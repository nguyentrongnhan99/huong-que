'use client';

import { useSyncExternalStore } from 'react';
import type { SessionUser } from './auth';

let session: SessionUser | null | undefined;
let revision = 0;
let loading = false;
const listeners = new Set<() => void>();
const syncKey = 'mien-huong-auth-change';

function updateSession(user: SessionUser | null) {
  session = user;
  listeners.forEach(listener => listener());
}

export function setClientSession(user: SessionUser | null) {
  revision++;
  loading = false;
  updateSession(user);
  try { localStorage.setItem(syncKey, crypto.randomUUID()); } catch {}
}

async function refreshSession() {
  const current = ++revision;
  loading = true;
  try {
    const response = await fetch('/api/auth/me', { cache: 'no-store' });
    if (!response.ok) throw new Error('Session unavailable');
    const { user } = await response.json() as { user: SessionUser | null };
    if (current === revision) updateSession(user);
  } catch {
    if (current === revision && session === undefined) updateSession(null);
  } finally {
    if (current === revision) loading = false;
  }
}

function syncSession(event: StorageEvent) {
  if (event.key === syncKey) void refreshSession();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener('storage', syncSession);
    window.addEventListener('focus', refreshSession);
  }
  if (session === undefined && !loading) void refreshSession();
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      window.removeEventListener('storage', syncSession);
      window.removeEventListener('focus', refreshSession);
    }
  };
}

const getSession = () => session;
const getServerSession = () => undefined;

export function useClientSession() {
  return useSyncExternalStore(subscribe, getSession, getServerSession);
}
