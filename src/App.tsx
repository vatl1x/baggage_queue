import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { loadClaims } from "./store/claimsSlice";
import ClaimsFilters from "./components/ClaimsFilters";
import ClaimsList from "./components/ClaimsList";
import ClaimDetails from "./components/ClaimDetails";

export default function App() {
  const dispatch = useAppDispatch();
  const filter = useAppSelector((state) => state.claims.filter);

  useEffect(() => {
    const request = dispatch(loadClaims(filter));
    return () => {
      request.abort();
    };
  }, [dispatch, filter]);

  return (
    <main>
      <h1>Очередь обращений по багажу</h1>
      <ClaimsFilters />
      <ClaimsList />
      <ClaimDetails />
    </main>
  );
}
