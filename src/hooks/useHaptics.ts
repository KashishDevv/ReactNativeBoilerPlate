import { useCallback } from 'react';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

export function useHaptics() {
  const light = useCallback(() => {
    ReactNativeHapticFeedback.trigger('impactLight', options);
  }, []);

  const medium = useCallback(() => {
    ReactNativeHapticFeedback.trigger('impactMedium', options);
  }, []);

  const success = useCallback(() => {
    ReactNativeHapticFeedback.trigger('notificationSuccess', options);
  }, []);

  const warning = useCallback(() => {
    ReactNativeHapticFeedback.trigger('notificationWarning', options);
  }, []);

  const error = useCallback(() => {
    ReactNativeHapticFeedback.trigger('notificationError', options);
  }, []);

  return { light, medium, success, warning, error };
}
