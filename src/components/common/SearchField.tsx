import React from 'react';
import { StyleSheet, TextInput } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { IconButton } from './IconButton';
import { Icons } from '@/components/icons';
import { strings } from '@/constants/strings';
import { useTheme } from '@/design-system';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  expanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
};

/** Icon that expands into a full-width field. Closing also clears the query. */
export function SearchField({
  value,
  onChangeText,
  placeholder = strings.users.searchPlaceholder,
  expanded,
  onExpandedChange,
}: Props) {
  const theme = useTheme();

  if (!expanded) {
    return (
      <IconButton
        accessibilityLabel={strings.users.searchOpen}
        onPress={() => onExpandedChange(true)}
        style={{ backgroundColor: theme.colors.surfaceMuted }}
      >
        <Icons.Search size={20} />
      </IconButton>
    );
  }

  return (
    <Animated.View
      entering={FadeIn.duration(theme.motion.duration.fast)}
      style={[
        styles.row,
        {
          minHeight: theme.touchTargets.min,
          borderRadius: theme.radii.full,
          borderColor: theme.colors.accent,
          backgroundColor: theme.colors.surface,
          paddingLeft: theme.spacing.lg,
          gap: theme.spacing.sm,
        },
      ]}
    >
      <Icons.Search size={18} color={theme.colors.muted} />
      <TextInput
        autoFocus
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.muted}
        selectionColor={theme.colors.accent}
        maxLength={80}
        returnKeyType="search"
        style={[
          styles.input,
          {
            color: theme.colors.text,
            fontFamily: theme.typography.body.fontFamily,
            fontSize: theme.typography.body.fontSize,
          },
        ]}
      />
      <IconButton
        accessibilityLabel={strings.users.searchClose}
        onPress={() => {
          onChangeText('');
          onExpandedChange(false);
        }}
      >
        <Icons.X size={18} color={theme.colors.muted} />
      </IconButton>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
  },
});
