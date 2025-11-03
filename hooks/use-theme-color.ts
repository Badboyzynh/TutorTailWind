/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/constants/theme';

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: string
) {
  // Force light theme for this app
  const theme = 'dark' as const;
  const colorFromProps = props[theme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    // Map color names to our theme
    const colorMap: Record<string, string> = {
      text: Colors.text.primary,
      background: Colors.background.primary,
      tint: Colors.interactive.primary,
      icon: Colors.text.secondary,
      tabIconDefault: Colors.text.secondary,
      tabIconSelected: Colors.interactive.primary,
      card: Colors.background.card,
      border: Colors.interactive.border,
      shadow: Colors.interactive.border,
    };
    return colorMap[colorName] || Colors.text.primary;
  }
}
