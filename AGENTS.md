Read AGENTS.md and the design brief. Build the sign-in flow: app/(auth)/signin.tsx (enter email) and app/(auth)/verify.tsx (enter 6-digit code). Remove signup.tsx; the backend creates the account automatically on first verify.

DESIGN DIRECTION
Clean, calm and trustworthy. Light background (theme.background), generous white space, one primary action per screen, no gradients, no illustrations, no decorative shapes. The brand appears once, small and confident.

SHARED LAYOUT: components/common/AuthLayout.tsx
- Safe area, KeyboardAvoidingView (padding on iOS, height on Android) and a ScrollView with keyboardShouldPersistTaps="handled", so the keyboard never covers the input or the button.
- Top row: Logo mark (36px, navy) on the left, language switch on the right as a small segmented control "EN | বাং" that changes the language instantly and persists it.
- Content area with 24px side padding, max width 420 for tablets.
- Children slot for the screen content, and a footer slot pinned to the bottom for small legal text.

SIGN-IN SCREEN
- Heading "Welcome to Response Bengal" (24px bold) and one-line subtitle: "Sign in with your email. We'll send you a 6-digit code." No password anywhere.
- Email Input (components/ui/Input): label "Email address", mail icon on the left, placeholder "you@example.com", keyboardType email-address, autoCapitalize none, autoCorrect off, autoComplete email, textContentType emailAddress, returnKeyType go, submit on keyboard Go. Autofocus on open.
- Trim and lowercase the email before sending. Validate on submit (and re-validate on change once an error is showing) with a Zod schema in utils/validation.ts. Inline error under the field, never an alert.
- Primary full-width "Continue" button (48px+ height, navy). Disabled until the email looks valid. Shows a spinner and "Sending code..." while the request runs. Prevent double taps.
- On success: navigate to verify with the email as a route param. On failure show a friendly inline message: use the backend's error message, and map codes: OTP_COOLDOWN -> "Please wait a few seconds before requesting another code.", network error -> "No connection. Check your internet and try again.", RATE_LIMITED -> "Too many attempts. Try again in a few minutes."
- Reassurance line under the button with a small lock icon: "We only use your email to sign you in." Footer: "By continuing you agree to the Terms and Privacy Policy" (the two words are tappable links to placeholder routes).
- Show the shared offline banner when there is no connection and disable Continue.

VERIFY SCREEN
- Back arrow (top left), heading "Enter the code", subtitle "We sent a 6-digit code to {email}" with the email in bold, and a small "Change email" text button that goes back.
- Code input in components/ui/OtpInput.tsx, reusable: six individual boxes (48x56, 12px radius, active box highlighted with the navy border), driven by ONE hidden TextInput so paste, autofill and the keyboard all work (keyboardType number-pad, maxLength 6, textContentType oneTimeCode, autoComplete one-time-code). Filter non-digits, so pasting "123 456" works. Autofocus on open. Tapping any box focuses the input. Props: value, onChange, onComplete, error, disabled.
- Auto-submit when the sixth digit is entered. No separate submit needed, but still show a "Verify" button for accessibility, disabled until 6 digits, with loading state.
- Errors shown under the boxes, boxes turn red-bordered with a short horizontal shake and an error haptic, and the code clears for retry. Map messages: wrong code -> "That code isn't right. {n} attempts left." if the backend sends the number, otherwise "That code isn't right. Please try again."; expired -> "This code has expired. Request a new one."; too many attempts -> "Too many wrong attempts. Request a new code."
- Resend: text "Didn't get it?" followed by "Resend code in 0:30" counting down, which becomes a tappable "Resend code" at zero. After resending, restart the countdown and show a small success toast "New code sent". Also add a hint: "Check your spam folder."
- On success: store the session through the auth store, then replace the route with (tabs). The root layout redirect handles it, do not duplicate navigation logic. Fire a success haptic.
- Hardware back and swipe back return to sign-in without losing the typed email.

ARCHITECTURE (keep it readable)
- All API calls go through services/authService.ts (sendOtp, verifyOtp). Screens never call axios directly.
- Put form logic in hooks/useSignIn.ts and hooks/useVerifyOtp.ts (state, validation, loading, error, submit, countdown). Screens only render.
- Error-to-message mapping lives in utils/authErrors.ts, one function, easy to read and translate.
- Components: AuthLayout, OtpInput, LanguageSwitch (components/common), plus the existing Button, Input, ErrorBanner.
- Every file under 150 lines, typed props, named exports, no any.

DETAILS
- All text comes from i18n (en and bn). Bengali text is longer: nothing may clip or overflow at 360px width or with large system fonts.
- Colors, spacing, radius and font sizes only from constants/theme.ts. Red is used only for error states here.
- Accessibility: labels on every input and button, error text announced to screen readers, OTP boxes grouped with an accessibilityLabel "6 digit code", touch targets 48px+, contrast 4.5:1.
- Respect reduce-motion: skip the shake and use only the red border.
- No console.log left behind.

FINISH
Run npx tsc --noEmit and fix errors. List the files you created or changed, and tell me how to test: valid email, invalid email, offline, wrong code, expired code, resend, paste a code, and language switch.