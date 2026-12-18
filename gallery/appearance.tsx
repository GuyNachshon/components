import { createContext, useContext } from 'react';
import type { ComponentAppearance } from '../src/appearance.js';
export const PreviewAppearance = createContext<ComponentAppearance>({});
export const usePreviewAppearance = () => useContext(PreviewAppearance);
