import { useEffect, type RefObject } from 'react';

/** Apply preview-only overrides to component roots, without editing the source examples. */
export function usePreviewTokens(ref: RefObject<HTMLDivElement | null>, values: Record<string, string>, identity: string) {
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const originals = new Map<HTMLElement, Map<string, string>>();
    function apply() {
      container!.querySelectorAll<HTMLElement>('[class]').forEach(node => {
        if (![...node.classList].some(name => /^(ui|oz)-/.test(name))) return;
        let saved = originals.get(node);
        if (!saved) { saved = new Map(); originals.set(node, saved); }
        for (const [name, value] of Object.entries(values)) {
          if (!/^--(?:ui|oz)-[a-zA-Z0-9-]+$/.test(name)) continue;
          if (!saved.has(name)) saved.set(name, node.style.getPropertyValue(name));
          node.style.setProperty(name, value);
        }
      });
    }
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(container, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      for (const [node, properties] of originals) for (const [name, value] of properties) {
        if (value) node.style.setProperty(name, value); else node.style.removeProperty(name);
      }
    };
  }, [ref, values, identity]);
}
