'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { IconRefresh } from './icons';

export default function RefreshButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      className={`btn btn-ghost btn-sm db-refresh-btn${isPending ? ' is-loading' : ''}`}
      onClick={() => startTransition(() => router.refresh())}
      disabled={isPending}
      aria-busy={isPending}
      title="Actualizar datos"
      aria-label="Actualizar datos"
    >
      <IconRefresh width={14} height={14} aria-hidden="true" />
      <span className="db-refresh-label">{isPending ? 'Actualizando…' : 'Actualizar'}</span>
    </button>
  );
}
