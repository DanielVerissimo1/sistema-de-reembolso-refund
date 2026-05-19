import { Link } from '@tanstack/react-router';

import CircleCheck from '../assets/icons/circle-check.svg?react';
import { Button } from '../components/button';

export default function Confirmation() {
  return (
    <div className="mx-auto flex max-w-lg flex-col gap-10 rounded-2xl bg-gray-500 p-10">
      <div className="flex flex-col items-center gap-6">
        <h1 className="font-bold text-2xl text-green-100">
          Solicitação enviada!
        </h1>
        <CircleCheck />
        <span className="text-center text-gray-200 text-sm">
          Agora é apenas aguardar! Sua solicitação será analisada e, em breve, o
          setor financeiro irá entrar em contato com você.
        </span>
      </div>

      <Button asChild>
        <Link to="/new-refund">Nova solicitação</Link>
      </Button>
    </div>
  );
}
