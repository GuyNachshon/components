# OtpInput

A verification code field of separate cells with paste and autofill support, verifying, wrong-code shake, a verified state, and a resend countdown button.

- Group: Inputs
- Import: `import { OtpInput } from "@guynachshon/components/OtpInput";`
- Copy the source: `npx github:GuyNachshon/components add OtpInput`
- Source: `src/OtpInput.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| length | `number` | `6` | Number of boxes |
| separator | `boolean \| number` | `false` | A small dash between the boxes – `true` puts it in the middle, a number after that many boxes |
| numeric | `boolean` | `true` | Digits only (numeric keyboard on phones); `false` allows letters too, shown in capitals |
| value | `string` |  | The code – makes it controlled |
| defaultValue | `string` | `""` | Starting code when uncontrolled |
| onChange | `(code: string) => void` |  |  |
| onComplete | `(code: string) => void` |  | Called once the last box is filled – typed, pasted or autofilled |
| status | `OtpStatus` | `"idle"` |  |
| errorMessage | `ReactNode` | `"That code didn't work. Try again."` | Shown below the boxes while `status` is "error" |
| clearOnError | `boolean` | `true` | Clears the boxes shortly after an error, ready for the next try |
| successLabel | `string` | `"Verified"` | Text in the pill after a successful check |
| onResend | `() => void` |  | Shows "Resend code" below the boxes once the countdown is over |
| resendIn | `number` | `30` | Seconds until the code can be resent |
| align | `"start" \| "center"` | `"start"` | Center the boxes and the lines below them |
| disabled | `boolean` | `false` |  |
| autoFocus | `boolean` | `false` |  |
| label | `string` | `"Verification code"` | Accessible name of the field |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { OtpInput } from '@guynachshon/components/OtpInput';

export default function Example() {
  return (<OtpInput label="Verification code" />);
}
```
