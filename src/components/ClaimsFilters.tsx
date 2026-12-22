import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setFilter } from "../store/claimsSlice";
import type { Filter } from "../types";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "new", label: "Новые" },
  { value: "in_progress", label: "В работе" },
];

export default function ClaimsFilters() {
  const dispatch = useAppDispatch();
  const filter = useAppSelector((state) => state.claims.filter);

  return (
    <div className="filters" role="group" aria-label="Фильтры">
      {FILTERS.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-pressed={filter === item.value}
          onClick={() => dispatch(setFilter(item.value))}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
