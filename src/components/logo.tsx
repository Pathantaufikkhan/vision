import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string }) => (
  <Link href="/" className={cn("flex items-center space-x-2", className)}>
    <svg
      width="38"
      height="18"
      viewBox="0 0 38 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-primary"
    >
      <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="3" />
      <circle cx="29" cy="9" r="7.5" stroke="currentColor" strokeWidth="3" />
      <line x1="18" y1="9" x2="20" y2="9" stroke="currentColor" strokeWidth="3" />
    </svg>
    <span className="font-headline text-2xl font-bold text-accent">
      Kwality Optical
    </span>
  </Link>
);

export default Logo;
