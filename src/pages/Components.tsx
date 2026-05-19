import { FileIcon, MagnifyingGlassIcon } from '@phosphor-icons/react';

import { Button } from '../components/button';
import { ButtonIcon } from '../components/button-icon';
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
import { FileInput } from '../components/file-input';
import { Input } from '../components/input';
import { NavLink } from '../components/nav-link';
import { SelectInput } from '../components/select';

export default function Components() {
  return (
    <main className="flex w-full flex-col items-center gap-6 p-5">
      <div className="flex w-full flex-col space-y-3">
        <Button>Label</Button>
        <Button disabled>Label</Button>
        <Button variant="outline" className="">
          <FileIcon size={18} /> Abrir comprovante
        </Button>
      </div>

      <div className="flex w-full flex-col space-y-3">
        <ButtonIcon icon={MagnifyingGlassIcon} />
        <ButtonIcon disabled icon={MagnifyingGlassIcon} />
      </div>

      <div className="flex w-full flex-col space-y-3">
        <Input labelText="Título" placeholder="Placeholder" />
      </div>

      <div className="flex w-full flex-col space-y-3">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/components">Componentes</NavLink>
      </div>

      <div className="flex w-full flex-col space-y-3">
        <SelectInput
          name="category"
          labelText="Categoria"
          options={[
            { label: 'Alimentação', value: 'food' },
            { label: 'Transporte', value: 'transport' },
          ]}
        />
      </div>

      <div className="flex w-full flex-col space-y-3">
        <FileInput />
      </div>

      <div className="flex w-full flex-col space-y-3">
        <ConfirmAlertDialogRoot>
          <ConfirmAlertDialogTrigger>
            <Button variant="primary">Abrir modal</Button>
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
                <ConfirmAlertDialogAction className="w-fit">
                  Confirmar
                </ConfirmAlertDialogAction>
              </div>
            </ConfirmAlertDialogContent>
          </ConfirmAlertDialogPortal>
        </ConfirmAlertDialogRoot>
      </div>
    </main>
  );
}
