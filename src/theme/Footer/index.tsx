import React from 'react';
import Link from '@docusaurus/Link';
import Logo from '@site/src/components/Logo';

const LINKS = [
  { to: '/docs/overview', label: 'Docs' },
  { to: '/keys', label: 'Keybindings' },
  { to: '/docs/theming', label: 'Theming' },
  { to: '/docs/plugins', label: 'Plugins' },
  { to: '/docs/faq', label: 'FAQ' },
  { to: '/brand', label: 'Brand' },
  { href: 'https://github.com/rizukirr/hyprsimple', label: 'GitHub' },
  { href: 'https://github.com/rizukirr/hyprsimple/issues', label: 'Report a problem' },
];

export default function Footer(): React.ReactNode {
  return (
    <footer className="hs-footer">
      <div className="container">
        <p className="hs-footer__mark" aria-hidden="true">
          <Logo size={26} />
          <span>hyprsimple</span>
        </p>
        <nav aria-label="Footer">
          <ul>
            {LINKS.map((l) => (
              <li key={l.label}>{'to' in l ? <Link to={l.to}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}</li>
            ))}
          </ul>
        </nav>
        <p className="hs-footer__legal">MIT licensed. Wallpapers ship with each theme in the repository.</p>
      </div>
    </footer>
  );
}
