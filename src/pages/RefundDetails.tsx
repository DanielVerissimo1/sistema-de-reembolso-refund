import { FileIcon } from '@phosphor-icons/react';
import { useNavigate, useParams } from '@tanstack/react-router';
import type { ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';

import { Button } from '../components/button';
import {
  ConfirmAlertDialogAction,
  ConfirmAlertDialogCancel,
  ConfirmAlertDialogContent,
  ConfirmAlertDialogDescription,
  ConfirmAlertDialogOverlay,
  ConfirmAlertDialogPortal,
  ConfirmAlertDialogRoot,
  ConfirmAlertDialogTitle,
  ConfirmAlertDialogTrigger,
} from '../components/confirm-dialog';
import { Input } from '../components/input';
import { SelectInput } from '../components/select';
import Skeleton from '../components/skeleton';
import { categoryOptions } from '../contexts/refunds/helpers';
import useRefund from '../contexts/refunds/hooks/use-refund';
import { useRefundReceipt } from '../contexts/refunds/hooks/use-refund-receipt';

export default function RefundDetails() {
  const { id } = useParams({ from: '/layout/refunds/$id' });
  const { refund, isLoading, isDeleting } = useRefund(id);
  const { fetchRefundReceipt, isLoading: isLoadingReceipt } =
    useRefundReceipt();

  async function handleOpenReceipt() {
    if (refund?.receipt.id) {
      const { url } = await fetchRefundReceipt(refund.receipt.id);
      window.open(`${import.meta.env.VITE_API_URL}${url}`, '_blank');
    }
  }

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-10 rounded-2xl bg-gray-500 p-10">
      <div className="flex flex-col gap-3">
        <h1 className="font-bold text-gray-100 text-xl">
          Solicitação de reembolso
        </h1>
        <span className="text-gray-200 text-sm">
          Dados da despesa para solicitar reembolso.
        </span>
      </div>

      <div className="flex flex-col gap-8">
        {isLoading ? (
          <InputSkeleton labelText="Nome da solicitação" />
        ) : (
          refund && (
            <Input
              readOnly
              name="name"
              value={refund.title}
              labelText="Nome da solicitação"
            />
          )
        )}

        <div className="flex items-center gap-4">
          {isLoading ? (
            <InputSkeleton labelText="Categoria" />
          ) : (
            refund && (
              <SelectInput
                labelText="Categoria"
                name="category"
                options={categoryOptions}
                value={refund.category}
                open={false}
              />
            )
          )}

          {isLoading ? (
            <InputSkeleton
              labelText="Valor"
              containerProps={{ className: 'max-w-[154px]' }}
              className="w-10"
            />
          ) : (
            refund && (
              <Input
                labelText="Valor"
                type="number"
                step="0.01"
                min="0"
                value={refund.value}
                name="value"
                placeholder="0,00"
                readOnly
                className="max-w-38.5"
              />
            )
          )}
        </div>

        <div className="space-y-4">
          <Button
            disabled={isLoading || isDeleting || isLoadingReceipt}
            variant="outline"
            onClick={handleOpenReceipt}
          >
            <FileIcon weight="bold" size="18" />
            {isLoadingReceipt ? 'Abrindo comprovante...' : 'Abrir comprovante'}
          </Button>

          <ConfirmFileDeletionDialog />
        </div>
      </div>
    </div>
  );
}

function ConfirmFileDeletionDialog() {
  const { id } = useParams({ from: '/layout/refunds/$id' });
  const navigate = useNavigate();
  const { refund, isLoading, deleteRefund, isDeleting } = useRefund(id);

  async function handleDelete() {
    if (refund) {
      await deleteRefund(refund.id);
      navigate({ to: '/' });
    }
  }

  return (
    <ConfirmAlertDialogRoot>
      <ConfirmAlertDialogTrigger asChild>
        <Button disabled={isDeleting || isLoading} variant="primary">
          {isDeleting ? 'Excluindo...' : 'Excluir'}
        </Button>
      </ConfirmAlertDialogTrigger>

      <ConfirmAlertDialogPortal>
        <ConfirmAlertDialogOverlay />
        <ConfirmAlertDialogContent className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <ConfirmAlertDialogTitle>
              Excluir solicitação
            </ConfirmAlertDialogTitle>
            <ConfirmAlertDialogDescription>
              Tem certeza que deseja excluir essa solicitação? Essa ação é
              irreversível.
            </ConfirmAlertDialogDescription>
          </div>

          <div className="flex w-full items-center justify-end gap-4">
            <ConfirmAlertDialogCancel className="w-fit">
              Cancelar
            </ConfirmAlertDialogCancel>
            <ConfirmAlertDialogAction onClick={handleDelete} className="w-fit">
              Confirmar
            </ConfirmAlertDialogAction>
          </div>
        </ConfirmAlertDialogContent>
      </ConfirmAlertDialogPortal>
    </ConfirmAlertDialogRoot>
  );
}

type Props = {
  labelText?: string;
  className?: string;
  containerProps?: ComponentProps<'div'>;
};

function InputSkeleton({ labelText, className, containerProps }: Props) {
  const propsWithoutClassName = { ...containerProps };
  delete propsWithoutClassName.className;

  return (
    <div
      className={twMerge(
        'flex w-full flex-col gap-2 text-2xs text-gray-200 uppercase',
        containerProps?.className,
      )}
      {...propsWithoutClassName}
    >
      {labelText}
      <div className="flex h-12 items-center rounded-lg border border-gray-300 py-4 pl-4 text-sm">
        <Skeleton className={twMerge('w-20', className)}>-</Skeleton>
      </div>
    </div>
  );
}
