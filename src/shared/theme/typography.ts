import { TextStyle } from 'react-native';

import { colors } from './colors';

export const typography = {
  h1: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.5,
  } satisfies TextStyle,
  h2: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.3,
  } satisfies TextStyle,
  h3: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  } satisfies TextStyle,
  body: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.text,
    lineHeight: 24,
  } satisfies TextStyle,
  bodyMedium: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    lineHeight: 24,
  } satisfies TextStyle,
  caption: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.textSecondary,
    lineHeight: 20,
  } satisfies TextStyle,
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    lineHeight: 20,
  } satisfies TextStyle,
  button: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textOnPrimary,
    letterSpacing: 0.2,
  } satisfies TextStyle,
} as const;
