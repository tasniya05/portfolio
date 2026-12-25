import { useEffect } from 'react';

// When a page is opened with a #section in the link (for example a nav link from the other page),
// jump to that section once the page has rendered. The browser can't do it on its own because the
// sections don't exist until React has drawn them.
export function useHashJump() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    jump();
    // Fonts and images can shift the layout a little after the first paint, so line it up again.
    document.fonts?.ready.then(jump);
    window.addEventListener('load', jump, { once: true });
    return () => window.removeEventListener('load', jump);
  }, []);
}
