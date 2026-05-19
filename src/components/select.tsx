import { CaretDownIcon, CheckIcon } from '@phosphor-icons/react';
import { Select } from 'radix-ui';

type Option = {
  value: string;
  label: string;
};

type Props = Select.SelectProps & {
  labelText?: string;
  error?: string;
  options: Option[];
};

export function SelectInput({ labelText, options, error, ...props }: Props) {
  return (
    <Select.Root {...props}>
      <Select.Trigger className="group group relative flex w-full max-w-88 flex-col items-start gap-2 text-2xs text-gray-200 outline-none transition-all focus-within:font-bold focus-within:text-green-100 data-[state=open]:font-bold data-[state=open]:text-green-100">
        {labelText && <span className="uppercase">{labelText}</span>}

        <div className="flex h-12 w-full items-center justify-between gap-2 rounded-lg border border-gray-300 px-4 py-3.5 font-normal text-gray-100 text-sm caret-green-100 outline-none transition-all group-focus-within:border-green-100 group-data-[state=open]:border-green-100 group-data-placeholder:text-gray-200">
          <Select.Value placeholder="Selecione" className="" />

          <Select.Icon>
            <CaretDownIcon />
          </Select.Icon>
        </div>

        {error && (
          <span className="absolute bottom-0 left-0 translate-y-full font-medium text-green-100 text-sm normal-case">
            {error}
          </span>
        )}
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          position="popper"
          className="flex w-(--radix-select-trigger-width) flex-col rounded-lg border border-gray-300 bg-gray-500 py-2 shadow-[0_2px_24px_0_rgba(0,0,0,0.08)]"
          sideOffset={4}
        >
          <Select.Viewport className="w-full">
            {options.map((option) => (
              <Select.Item
                className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-gray-100 text-sm outline-green-100 hover:bg-gray-400 focus-visible:bg-gray-400 data-[state=checked]:font-bold"
                value={option.value}
                key={option.value}
              >
                <Select.ItemText>{option.label}</Select.ItemText>
                <Select.ItemIndicator>
                  <CheckIcon className="size-5 text-green-100" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
