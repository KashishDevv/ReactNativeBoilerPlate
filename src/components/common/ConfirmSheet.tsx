import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { Button } from './Button';
import { Text, Heading } from './Text';
import { strings } from '@/constants/strings';
import { useTheme } from '@/design-system';

type Props = {
  visible: boolean;
  title: string;
  body?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

/** Bottom-sheet style confirm for critical actions (centered only when product requires). */
export function ConfirmSheet({
  visible,
  title,
  body,
  confirmLabel = strings.common.confirm,
  cancelLabel = strings.common.cancel,
  danger,
  onConfirm,
  onCancel,
}: Props) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onCancel}>
      <Pressable
        style={[styles.scrim, { backgroundColor: theme.colors.scrim }]}
        onPress={onCancel}
      />
      <View
        style={[
          styles.sheet,
          {
            backgroundColor: theme.colors.surface,
            borderTopLeftRadius: theme.radii.xl,
            borderTopRightRadius: theme.radii.xl,
            padding: theme.spacing.xl,
            gap: theme.spacing.md,
            zIndex: theme.zIndex.sheet,
          },
        ]}
      >
        <Heading level={3}>{title}</Heading>
        {body ? <Text color="textSecondary">{body}</Text> : null}
        <Button
          title={confirmLabel}
          variant={danger ? 'danger' : 'primary'}
          onPress={onConfirm}
        />
        <Button title={cancelLabel} variant="ghost" onPress={onCancel} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    ...StyleSheet.absoluteFill,
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
});
