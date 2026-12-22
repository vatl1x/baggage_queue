import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loadClaims, selectClaim } from "../store/claimsSlice";
import { STATUS_LABELS } from "../types";

export default function ClaimsList() {
  const dispatch = useAppDispatch();
  const { filter, items, selectedId, loading, error } = useAppSelector(
    (state) => state.claims,
  );

  if (loading) {
    return <p role="status">Загрузка…</p>;
  }

  if (error) {
    return (
      <div className="error" role="alert">
        <p>Ошибка загрузки</p>
        <button type="button" onClick={() => dispatch(loadClaims(filter))}>
          Повторить
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return <p>Нет обращений</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            aria-current={item.id === selectedId ? "true" : undefined}
            onClick={() => dispatch(selectClaim(item.id))}
          >
            {item.id} — {item.topic} —{" "}
            <span className="status">{STATUS_LABELS[item.status]}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
