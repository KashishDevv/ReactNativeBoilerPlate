import { useSyncExternalStore } from 'react';
import { AccessibilityInfo } from 'react-native';

/** One native subscription for the whole app; list rows all read this hook. */
let reduceMotion = false;
let started = false;
const listeners = new Set<() => void>();

function update(next: boolean) {
  if (next !== reduceMotion) {
    reduceMotion = next;
    listeners.forEach(notify => notify());
  }
}

function subscribe(notify: () => void) {
  if (!started) {
    started = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then(update)
      .catch(() => undefined);
    AccessibilityInfo.addEventListener('reduceMotionChanged', update);
  }
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

export function useReduceMotion(): boolean {
  return useSyncExternalStore(subscribe, () => reduceMotion);
}
