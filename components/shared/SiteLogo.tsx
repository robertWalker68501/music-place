'use client';

import { cn } from 'cn';
import Image from 'next/image';
import Link from 'next/link';

type SiteLogoProps = {
  href: string;
  classNames?: string;
  onClick?: () => void;
  imgSrc?: string;
  imgAlt?: string;
  imgHeight?: number;
  imgWidth?: number;
  text?: string;
};

const SiteLogo = ({
  href,
  classNames,
  onClick,
  imgSrc = '/assets/images/logo.png',
  imgAlt = 'MusiciansPlace Logo',
  imgHeight = 45,
  imgWidth = 45,
  text = 'MusiciansPlace',
}: SiteLogoProps) => {
  return (
    <Link
      href={href}
      className={cn(
        'font-heading flex items-center gap-2 text-2xl',
        classNames
      )}
      onClick={onClick}
    >
      <Image
        src={imgSrc}
        alt={imgAlt}
        height={imgHeight}
        width={imgWidth}
      />
      {text}
    </Link>
  );
};

export default SiteLogo;
