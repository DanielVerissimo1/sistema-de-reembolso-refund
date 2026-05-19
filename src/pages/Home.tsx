import { Pagination } from '../components/pagination';
import { RefundsList } from '../contexts/refunds/components/refunds-list';
import { RefundsSearch } from '../contexts/refunds/components/refunds-search';

export default function Home() {
  return (
    <section className="mx-auto flex max-w-270.5 flex-col gap-6 rounded-2xl bg-gray-500 p-10">
      <h1 className="font-bold text-xl">Solicitações</h1>

      <RefundsSearch />

      <div className="h-px w-full bg-gray-400" />

      <RefundsList />

      <Pagination />
    </section>
  );
}
