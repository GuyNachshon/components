"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './glow-keyboard-original.js';

export interface GlowKeyboardProps {
  /** Placeholder shown while the AI prompt is empty. */
  placeholder?: string;
  /** Accessible label for the group that holds the prompt and keyboard. */
  label?: string;
  /** Called with the trimmed prompt text when Enter is pressed. The field is cleared afterwards. */
  onSubmit?: (value: string) => void;
  /** Set to false to stop decorative animation (floor drift, glow breathing, entry rise). Default true. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties;
}

const Keyboard=render as unknown as ComponentType<GlowKeyboardProps>;
/** Glass AI prompt above a glass keyboard. Keys light up on real key presses. Props come from the app. */
export function GlowKeyboard(props:GlowKeyboardProps){return <Keyboard {...props}/>;}
