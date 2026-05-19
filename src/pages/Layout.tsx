import { Link, Outlet } from '@tanstack/react-router';

import Logo from '../assets/images/logo.svg?react';
import { Button } from '../components/button';
import { NavLink } from '../components/nav-link';

export default function Layout() {
  return (
    <main className="space-y-10 px-2 pt-10 pb-14">
      <header className="mx-auto flex max-w-296.25 items-center justify-between gap-10">
        <Logo />

        <div className="flex items-center gap-4">
          <NavLink to="/">Solicitações de reembolso</NavLink>
          <Button asChild className="w-fit">
            <Link to="/new-refund">Nova solicitação</Link>
          </Button>
        </div>
      </header>

      <Outlet />
    </main>
  );
}
