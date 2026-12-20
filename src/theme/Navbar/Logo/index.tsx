import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Logo from '@site/src/components/Logo';

export default function NavbarLogo(): React.ReactNode {
  return (
    <Link to={useBaseUrl('/')} className="navbar__brand hs-brand">
      <Logo size={24} className="hs-brand__mark" />
      <b className="navbar__title text--truncate">hyprsimple</b>
    </Link>
  );
}
