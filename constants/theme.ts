export const colors = {
  navy: "#0B1F3A",
  primary: "#0B1F3A",
  primaryDark: "#071529",
  primaryLight: "#E8EEF5",
  secondary: "#1E3A5F",
  background: "#F5F7FA",
  surface: "#FFFFFF",
  card: "#FFFFFF",
  text: "#0F172A",
  textSecondary: "#334155",
  textMuted: "#64748B",
  textLight: "#64748B",
  mutedLight: "#CBD5E1",
  border: "#E2E8F0",
  white: "#FFFFFF",
  whiteTrack: "rgba(255, 255, 255, 0.2)",
  black: "#0F172A",
  shadow: "#0B1F3A",
  danger: "#E5383B",
  dangerLight: "#FDECEC",
  success: "#16A34A",
  successLight: "#DCFCE7",
  warning: "#F59E0B",
  warningLight: "#FEF3C7",
  info: "#0B1F3A",
  infoLight: "#E8EEF5",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  card: 16,
  input: 12,
  button: 12,
  full: 9999,
} as const;

export const sizes = {
  touchTarget: 48,
  iconSm: 16,
  iconMd: 20,
  iconLg: 24,
  iconXl: 32,
  logoLg: 96,
  logoAuth: 36,
  authMaxWidth: 420,
  otpBoxWidth: 48,
  otpBoxHeight: 56,
  pulseRing: 168,
  progressHeight: 4,
  progressWidth: 200,
  borderThin: 1,
  divider: 2,
} as const;

export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  wordmark: 28,
  xxl: 32,
  hero: 32,
} as const;

export const fontWeights = {
  regular: "400",
  semibold: "600",
  bold: "700",
} as const;

export const fonts = {
  en: {
    regular: "Inter_400Regular",
    semibold: "Inter_600SemiBold",
    bold: "Inter_700Bold",
  },
  bn: {
    regular: "HindSiliguri_400Regular",
    semibold: "HindSiliguri_600SemiBold",
    bold: "HindSiliguri_700Bold",
  },
} as const;

export const typography = {
  hero: { fontSize: fontSizes.xxl, lineHeight: 40, weight: "bold" },
  wordmark: { fontSize: fontSizes.wordmark, lineHeight: 36, weight: "bold" },
  title: { fontSize: fontSizes.xl, lineHeight: 32, weight: "bold" },
  subtitle: { fontSize: fontSizes.lg, lineHeight: 28, weight: "semibold" },
  body: { fontSize: fontSizes.md, lineHeight: 24, weight: "regular" },
  label: { fontSize: fontSizes.sm, lineHeight: 20, weight: "semibold" },
  caption: { fontSize: fontSizes.xs, lineHeight: 16, weight: "regular" },
} as const;

export const shadows = {
  soft: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  card: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  top: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 6,
  },
} as const;

export const forestTheme = {
  primary: colors.primary,
  secondary: colors.secondary,
  background: colors.background,
  text: colors.text,
  border: colors.border,
  white: colors.white,
  textLight: colors.textMuted,
  card: colors.card,
  shadow: colors.shadow,
} as const;
