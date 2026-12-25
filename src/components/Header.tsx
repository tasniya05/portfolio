import { LeafIcon } from './LeafIcon';
import { url } from '../url';

// Shared top bar, pinned to the top while scrolling. "tas" opens the personal page; on that page the section links lead back home.
export function Header({ home = true }: { home?: boolean }) {
  const base = home ? '' : url('/');
  return (
    <div className="topbar">
    <header className="top">
      <a href={url('/tas/')} className="top__tas" title="More about me as a person">
        <LeafIcon className="top__leaf" />
        tas
      </a>
      <div className="top__right">
        <nav className="top__nav">
          <a href={`${base}#work`}>Work</a>
          <a href={`${base}#projects`}>Projects</a>
          <a href={`${base}#skills`}>Skills</a>
          <a href={`${base}#study`}>Study</a>
        </nav>
      </div>
    </header>
    </div>
  );
}
