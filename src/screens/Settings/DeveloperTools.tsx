import React, { useState } from 'react';
import { Platform, View } from 'react-native';
import { Button, InfoRow, InfoSection } from '@/components/common';
import { Icons } from '@/components/icons';
import { strings } from '@/constants/strings';
import { appConfig } from '@/config/appConfig';
import { useTheme } from '@/design-system';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { showToast } from '@/features/ui/uiSlice';
import { decrement, increment, reset } from '@/features/counter/counterSlice';
import { logger } from '@/services/logger';
import BridgingCodeModule from '@/native-modules/NativeBridgingCodeModule';
import type { createSettingsStyles } from './Settings.styles';

const NATIVE_TEST_URL = `${appConfig.apiBaseUrl}/users/1?select=firstName`;

/** Development builds only: store and native-module checks. */
export function DeveloperTools({
  styles,
}: {
  styles: ReturnType<typeof createSettingsStyles>;
}) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const counter = useAppSelector(s => s.counter.value);
  const [open, setOpen] = useState(false);

  const runNativeTest = async () => {
    if (!BridgingCodeModule) {
      dispatch(showToast({ message: strings.settings.nativeMissing, tone: 'error' }));
      return;
    }
    try {
      if (Platform.OS === 'ios') {
        await BridgingCodeModule.passString('Hello from Settings');
        await BridgingCodeModule.makeApiCall(NATIVE_TEST_URL);
      } else {
        BridgingCodeModule.showToast('Hello from Settings');
        await BridgingCodeModule.examplePayment('Api Called', 'demo-donation');
        await BridgingCodeModule.callExampleApi(NATIVE_TEST_URL);
      }
      dispatch(showToast({ message: strings.settings.nativeOk, tone: 'success' }));
    } catch (error) {
      logger.error('native-module', error);
      dispatch(showToast({ message: strings.settings.nativeErrorBody, tone: 'error' }));
    }
  };

  return (
    <View style={styles.section}>
      <InfoSection title={strings.settings.developer}>
        <InfoRow
          label={
            open ? strings.settings.developerHide : strings.settings.developerShow
          }
          onPress={() => setOpen(value => !value)}
          trailing={
            <View style={open && styles.disclosureOpen}>
              <Icons.ChevronRight size={18} color={theme.colors.muted} />
            </View>
          }
        />
        {open ? (
          <InfoRow label={strings.settings.reduxCounter} value={String(counter)} />
        ) : null}
        {open ? (
          <InfoRow
            label={strings.settings.nativeModule}
            value={
              BridgingCodeModule
                ? strings.settings.nativeLinked
                : strings.settings.nativeNotLinked
            }
          />
        ) : null}
      </InfoSection>
      {open ? (
        <>
          <View style={styles.counterActions}>
            <Button
              title={strings.settings.counterDecrement}
              variant="secondary"
              onPress={() => {
                dispatch(decrement());
              }}
              style={styles.devButton}
            />
            <Button
              title={strings.settings.counterIncrement}
              variant="secondary"
              onPress={() => {
                dispatch(increment());
              }}
              style={styles.devButton}
            />
            <Button
              title={strings.settings.counterReset}
              variant="ghost"
              onPress={() => {
                dispatch(reset());
                dispatch(showToast({ message: strings.settings.counterResetToast }));
              }}
              style={styles.devButton}
            />
          </View>
          <Button
            title={strings.settings.nativeRun}
            variant="secondary"
            onPress={runNativeTest}
          />
        </>
      ) : null}
    </View>
  );
}
