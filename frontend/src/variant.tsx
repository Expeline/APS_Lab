import type { Row, Snapshot } from './api'
import { Table } from './Table'

export const identity = {
  title: 'Центр обработки заданий рендеринга',
  free: 'Свободная система',
  overflow: 'Переполнение',
}

export type VariantState = { batch: Row | null; last_batch: Row | null }
export function SourceType(_props: { index: number }) { return null }
export function BufferPointer(_snapshot: Snapshot, _row: Row) { return false }

export function VariantPanel({ snapshot }: { snapshot: Snapshot }) {
  return <section className="variant-panel">
    <p className="muted">Состав пакета фиксируется при открытии (Д2Б5).</p>
    <Table title="Активный пакет" rows={snapshot.batch ? [snapshot.batch] : []} empty="Активного пакета нет." />
    {snapshot.last_batch && <Table title="Последний закрытый пакет" rows={[snapshot.last_batch]} />}
  </section>
}
