import { Link } from '@tanstack/react-router';
import type { ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';

type Props = ComponentProps<typeof Link>;

export function NavLink({ className, children, ...props }: Props) {
  const baseClassName = twMerge(
    'px-5 py-3 font-semibold text-gray-200 text-sm transition-colors hover:text-green-100',
    typeof className === 'string' ? className : undefined,
  );

  return (
    <Link
      className={baseClassName}
      activeProps={{ className: twMerge(baseClassName, 'text-green-100') }}
      {...props}
    >
      {children}
    </Link>
  );
}
