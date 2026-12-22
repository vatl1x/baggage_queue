import { useAppSelector } from "../store/hooks";
import { STATUS_LABELS } from "../types";

export default function ClaimDetails() {
  const { items, selectedId, loading, error } = useAppSelector(
    (state) => state.claims,
  );

  if (loading || error || !selectedId) return null;

  const item = items.find((claim) => claim.id === selectedId);
  if (!item) return null;

  return (
    <section className="details" aria-label="Детали обращения">
      <h2>Детали обращения</h2>
      <p>ID: {item.id}</p>
      <p>Тема: {item.topic}</p>
      <p>Статус: {STATUS_LABELS[item.status]}</p>
    </section>
  );
}
