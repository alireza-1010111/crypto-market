import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { TailSpin } from "react-loader-spinner";
import { api } from "../services/api";
import CoinChart from "../components/CoinChart/CoinChart";
import {
  formatCurrency,
  formatNumber,
  getFriendlyErrorMessage,
} from "../utils/formatters";
import styles from "./CoinDetailPage.module.css";

function CoinDetailPage() {
  const { id } = useParams();
  const [coinsDetail, setCoinDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchedData = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await api(`coins/${id}`, {}, controller.signal);
        setCoinDetail(data);
      } catch (requestError) {
        if (requestError.name !== "CanceledError" && !controller.signal.aborted) {
          setError(getFriendlyErrorMessage(requestError, "We couldn't load this cryptocurrency. Please try again."));
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchedData();
    return () => controller.abort();
  }, [id, retryCount]);

  if (loading) {
    return (
      <main className={styles.page}>
        <div className={styles.pageStatus}>
          <TailSpin width="48px" height="48px" color="#397deb" />
          <span>Loading cryptocurrency details...</span>
        </div>
      </main>
    );
  }

  if (error || !coinsDetail) {
    return (
      <main className={styles.page}>
        <div className={styles.pageStatus}>
          <p>{error || "Cryptocurrency details are not available."}</p>
          <button
            type="button"
            className={styles.retryButton}
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  const marketData = coinsDetail.market_data || {};
  const stats = [
    { label: "24h Volume", value: formatCurrency(marketData.total_volume?.usd, "usd") },
    { label: "Market Cap", value: formatCurrency(marketData.market_cap?.usd, "usd") },
    { label: "24h High", value: formatCurrency(marketData.high_24h?.usd, "usd") },
    { label: "24h Low", value: formatCurrency(marketData.low_24h?.usd, "usd") },
    { label: "Max Supply", value: formatNumber(marketData.max_supply) },
    { label: "Circulating Supply", value: formatNumber(marketData.circulating_supply) },
  ];

  return (
    <main className={styles.page}>
      <section className={styles.identity}>
        {coinsDetail.image?.large && (
          <img
            className={styles.coinImage}
            src={coinsDetail.image.large}
            alt={`${coinsDetail.name || "Cryptocurrency"} logo`}
          />
        )}
        <div className={styles.identityText}>
          <h1 className={styles.coinTitle}>
            {coinsDetail.name || "Unknown cryptocurrency"}{" "}
            {coinsDetail.symbol && `(${coinsDetail.symbol.toUpperCase()})`}
          </h1>
          <p className={styles.rank}>
            {coinsDetail.market_cap_rank
              ? `Market cap rank #${formatNumber(coinsDetail.market_cap_rank, { maximumFractionDigits: 0 })}`
              : "Market cap rank unavailable"}
          </p>
        </div>
      </section>

      <section className={styles.stats}>
        {stats.map((stat) => (
          <article className={styles.statCard} key={stat.label}>
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
          </article>
        ))}
      </section>

      <section className={styles.chartSection}>
        <CoinChart id={id} />
      </section>

      <section className={styles.description}>
        <h2>About {coinsDetail.name || "this cryptocurrency"}</h2>
        {coinsDetail.description?.en ? (
          <p>{coinsDetail.description.en}</p>
        ) : (
          <p>Description is not available for this cryptocurrency.</p>
        )}
      </section>
    </main>
  );
}

export default CoinDetailPage;
