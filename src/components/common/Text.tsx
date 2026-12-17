import React from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { useTheme, type TypographyVariant } from '@/design-system';

type Props = RNTextProps & {
  variant?: TypographyVariant;
  color?:
    | 'text'
    | 'textSecondary'
    | 'textInverse'
    | 'accent'
    | 'error'
    | 'muted'
    | 'primary';
};

export function Text({
  variant = 'body',
  color = 'text',
  style,
  children,
  ...rest
}: Props) {
  const theme = useTheme();
  return (
    <RNText
      style={[
        theme.typography[variant],
        { color: theme.colors[color] },
        style,
      ]}
      {...rest}
    >
      {children}
    </RNText>
  );
}

export function Heading({
  level = 1,
  ...rest
}: Omit<Props, 'variant'> & { level?: 1 | 2 | 3 }) {
  return <Text accessibilityRole="header" {...rest} variant={`h${level}`} />;
}
