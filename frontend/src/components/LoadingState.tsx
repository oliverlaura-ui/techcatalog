export function LoadingState({ label = 'Cargando...' }: { label?: string }) {
  return <div className="loading-state"><div className="spinner" />{label}</div>
}
