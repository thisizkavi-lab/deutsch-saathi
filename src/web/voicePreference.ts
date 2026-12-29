import { useCallback, useSyncExternalStore } from 'react';

export type VoiceGender = 'female' | 'male';

const PREFS_STORAGE_KEY = 'artico.preferences.v1';
const PREFS_EVENT = 'artico:preferences-change';

function isVoiceGender(value: unknown): value is VoiceGender {
  return value === 'female' || value === 'male';
}

export function oppositeVoiceGender(gender: VoiceGender): VoiceGender {
  return gender === 'male' ? 'female' : 'male';
}

// A learner can choose their voice before any lesson has mounted. Keep a
// tab-local override only if writing the shared Account preferences failed.
let sessionVoice: VoiceGender | undefined;
function rememberSessionVoice(event: Event) {
  const detail = (event as CustomEvent).detail;
  if (!isVoiceGender(detail?.voiceGender)) return;
  sessionVoice = detail.persistent === false ? detail.voiceGender : undefined;
}
function resetSessionVoice(event: StorageEvent) {
  if (event.key === PREFS_STORAGE_KEY || event.key === null) sessionVoice = undefined;
}

if (typeof window !== 'undefined') {
  window.addEventListener?.(PREFS_EVENT, rememberSessionVoice);
  window.addEventListener?.('storage', resetSessionVoice);
  import.meta.hot?.dispose(() => {
    window.removeEventListener?.(PREFS_EVENT, rememberSessionVoice);
    window.removeEventListener?.('storage', resetSessionVoice);
  });
}

// Personalized for Lakshmi: female learner voice is always active.
export function getLearnerVoiceGender(): VoiceGender {
  return 'female';
}

export function setLearnerVoiceGender(_gender: VoiceGender): void {
  // Fixed to female for Lakshmi.
}

export function resolveRoleVoiceGender(
  role: 'you' | 'partner',
  learnerGender: VoiceGender = getLearnerVoiceGender()
): VoiceGender {
  return role === 'you' ? learnerGender : oppositeVoiceGender(learnerGender);
}

function subscribeVoicePreference(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === PREFS_STORAGE_KEY || event.key === null) listener();
  };
  const onCustom = () => listener();
  window.addEventListener('storage', onStorage);
  window.addEventListener(PREFS_EVENT, onCustom);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(PREFS_EVENT, onCustom);
  };
}

export function useLearnerVoiceGender(): [VoiceGender, (next: VoiceGender) => void] {
  const gender = useSyncExternalStore(
    subscribeVoicePreference,
    getLearnerVoiceGender,
    () => 'female' as VoiceGender
  );
  const update = useCallback((next: VoiceGender) => {
    setLearnerVoiceGender(next);
  }, []);
  return [gender, update];
}
