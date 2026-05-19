import { CloudArrowUpIcon } from '@phosphor-icons/react';
import { type ComponentProps, useState } from 'react';
import { twMerge } from 'tailwind-merge';

type Props = ComponentProps<'input'> & {
  labelText?: string;
  error?: string;
};

export function FileInput({
  className,
  placeholder,
  labelText,
  error,
  ...props
}: Props) {
  const [isEmpty, setIsEmpty] = useState(true);

  function checkEmpty(event: React.ChangeEvent<HTMLInputElement>) {
    setIsEmpty(event.target.files?.length === 0);
  }

  return (
    <label
      className={twMerge(
        'group relative flex w-fit flex-col gap-2 text-2xs text-gray-200 uppercase',
        className,
      )}
    >
      {labelText}
      <div className="relative flex items-center justify-between rounded-lg border border-gray-300 pl-3">
        <input
          type="file"
          className="peer text-gray-200 text-sm file:hidden"
          onChange={checkEmpty}
          {...props}
        />

        {isEmpty && (
          <span className="pointer-events-none absolute left-3 flex min-h-8 min-w-30 items-center justify-center bg-gray-500 text-gray-200 text-sm normal-case">
            {placeholder}
          </span>
        )}

        <div className="rounded-lg bg-green-100 p-3 transition-colors group-hover:peer-enabled:group-enabled/fieldset:bg-green-200">
          <CloudArrowUpIcon className="size-6 shrink-0 rounded-lg text-white" />
        </div>
      </div>

      {error && (
        <span className="absolute bottom-0 left-0 translate-y-full font-medium text-green-100 text-sm normal-case">
          {error}
        </span>
      )}
    </label>
  );
}
