import { createContext, useContext } from 'react';
export const PreviewAppearance = createContext<{ motion?: boolean }>({});
export const usePreviewAppearance = () => useContext(PreviewAppearance);
