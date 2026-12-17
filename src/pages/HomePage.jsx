import { useEffect, useState } from "react";
import { api } from "../services/api";
import styles from "./HomePage.module.css";
import CoinTable from "../components/CoinTable/CoinTable";
import Pagination from "../components/Pagination/Pagination";
import CurrencySelector from "../components/CurrencySelector/CurrencySelector";
import SearchBox from "../components/Search/SearchBox";
import { getFriendlyErrorMessage } from "../utils/formatters";

function HomePage() {
  const [coins, setCoins] = useState([]);
  const [page, setPage] = useState(1);
  const [vsCurrency, setVsCurrency] = useState("usd");
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchError, setSearchError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [searchRetryCount, setSearchRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchedData = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await api(
          "coins/markets",
          { page, vs_currency: vsCurrency },
          controller.signal,
        );

        setCoins(Array.isArray(data) ? data : []);
      } catch (requestError) {
        if (requestError.name !== "CanceledError" && !controller.signal.aborted) {
          setError(getFriendlyErrorMessage(requestError, "We couldn't load market data. Please try again."));
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchedData();
    return () => controller.abort();
  }, [page, vsCurrency, retryCount]);

  useEffect(() => {
    const query = search.trim();
    if (!query) {
      setSearchResult([]);
      setSearchError("");
      setSearchLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    setSearchLoading(true);
    setSearchError("");
    setSearchResult([]);
    const debounceId = window.setTimeout(async () => {
      try {
        setSearchLoading(true);
        setSearchError("");

        const data = await api("search", { query }, controller.signal);
        setSearchResult(Array.isArray(data?.coins) ? data.coins : []);
      } catch (requestError) {
        if (requestError.name !== "CanceledError" && !controller.signal.aborted) {
          setSearchError(getFriendlyErrorMessage(requestError, "We couldn't complete your search. Please try again."));
          setSearchResult([]);
        }
      } finally {
        if (!controller.signal.aborted) setSearchLoading(false);
      }
    }, 350);

    return () => {
      window.clearTimeout(debounceId);
      controller.abort();
    };
  }, [search, searchRetryCount]);

  return (
    <div className={styles.page}>
      <SearchBox
        search={search}
        setSearch={setSearch}
        searchResult={searchResult}
        loading={searchLoading}
        error={searchError}
        onRetry={() => setSearchRetryCount((count) => count + 1)}
      />
      <CurrencySelector vsCurrency={vsCurrency} setVsCurrency={setVsCurrency} />
      <CoinTable
        loading={loading}
        error={error}
        onRetry={() => setRetryCount((count) => count + 1)}
        coins={coins}
        vsCurrency={vsCurrency}
      />
      <Pagination page={page} setPage={setPage} />
    </div>
  );
}

export default HomePage;
