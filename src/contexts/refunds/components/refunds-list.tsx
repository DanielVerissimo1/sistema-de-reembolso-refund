import { Link } from '@tanstack/react-router';

import Skeleton from '../../../components/skeleton';
import { categoryIcons } from '../helpers';
import useRefunds from '../hooks/use-refunds';

export function RefundsList() {
  const { refunds, isLoadingRefunds } = useRefunds();

  return (
    <div className="flex flex-col gap-4">
      {isLoadingRefunds ? (
        Array.from({ length: 10 }).map((_, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: this is a static list for skeleton loading
          <RefundsListSkeleton key={index} />
        ))
      ) : refunds && refunds.data.length > 0 ? (
        refunds.data.map((refund) => {
          const Icon = categoryIcons[refund.category].icon;
          const categoryText = categoryIcons[refund.category].label;

          return (
            <Link
              to="/refunds/$id"
              params={{ id: refund.id }}
              key={refund.id}
              className="flex items-center justify-between py-0.5"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-gray-400 p-2">
                  <Icon weight="fill" className="size-4.5 text-green-100" />
                </div>

                <div className="flex flex-col">
                  <span className="font-bold text-sm">{refund.title}</span>
                  <span className="text-gray-200 text-xs">{categoryText}</span>
                </div>
              </div>

              <div className="text-gray-200 text-xs">
                R${' '}
                <span className="font-semibold text-gray-100 text-sm">
                  {refund.value}
                </span>
              </div>
            </Link>
          );
        })
      ) : (
        <RefundsListEmpty />
      )}
    </div>
  );
}

function RefundsListSkeleton() {
  return (
    <div className="flex items-center justify-between py-0.5">
      <div className="flex items-center gap-3">
        <Skeleton className="size-8.5 rounded-full" />

        <div className="flex flex-col gap-1">
          <Skeleton className="h-4.5 w-20" />
          <Skeleton className="h-3.5 w-16" />
        </div>
      </div>

      <Skeleton className="h-5 w-12" />
    </div>
  );
}

function RefundsListEmpty() {
  return (
    <div className="flex items-center justify-center p-10 text-gray-200 text-sm">
      Nenhuma solicitação encontrada.
    </div>
  );
}
