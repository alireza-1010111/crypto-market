import { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TailSpin } from "react-loader-spinner";
import { api } from "../../services/api";
import {
  formatCompactNumber,
  formatCurrency,
  getFriendlyErrorMessage,
} from "../../utils/formatters";
import styles from "./CoinChart.module.css";

function CoinChart({ id }) {
  const [chartData, setChartData] = useState([]);
  const [days, setDays] = useState(7);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [vsCurrency, setVsCurrency] = useState("usd");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchChart = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await api(
          `coins/${id}/market_chart`,
          { vs_currency: vsCurrency, days },
          controller.signal,
        );

        setChartData(Array.isArray(data?.prices) ? data.prices : []);
      } catch (requestError) {
        if (requestError.name !== "CanceledError" && !controller.signal.aborted) {
          setError(getFriendlyErrorMessage(requestError, "We couldn't load the price chart. Please try again."));
          setChartData([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchChart();
    return () => controller.abort();
  }, [id, days, vsCurrency, retryCount]);

  const formattedData = useMemo(
    () =>
      chartData
        .filter(
          (item) =>
            Array.isArray(item) &&
            Number.isFinite(Number(item[0])) &&
            Number.isFinite(Number(item[1])),
        )
        .map((item) => ({
          date: new Date(item[0]).toLocaleString(
            "en-US",
            days === 1
              ? { hour: "2-digit", minute: "2-digit" }
              : { month: "short", day: "numeric" },
          ),
          price: Number(item[1]),
        })),
    [chartData, days],
  );

  return (
    <div className={styles.chart}>
      <div className={styles.toolbar}>
        <div className={styles.rangeButtons} aria-label="Chart time range">
          {[1, 7, 30, 90, 365].map((day) => (
            <button
              className={`${styles.rangeButton} ${days === day ? styles.active : ""}`}
              key={day}
              type="button"
              aria-pressed={days === day}
              onClick={() => setDays(day)}
            >
              {day === 1 ? "24H" : `${day}D`}
            </button>
          ))}
        </div>

        <select
          className={styles.currencySelect}
          value={vsCurrency}
          onChange={(event) => setVsCurrency(event.target.value)}
          aria-label="Chart currency"
        >
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="gbp">GBP</option>
        </select>
      </div>

      <div className={styles.chartCanvas}>
        {loading ? (
          <div className={styles.chartStatus}>
            <TailSpin width="42px" height="42px" color="#397deb" />
            <span>Loading price history...</span>
          </div>
        ) : error ? (
          <div className={styles.chartStatus}>
            <p>{error}</p>
            <button
              type="button"
              className={styles.retryButton}
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Try again
            </button>
          </div>
        ) : formattedData.length === 0 ? (
          <div className={styles.chartStatus}>
            Price history is not available for this time range.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={formattedData} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
              <XAxis
                dataKey="date"
                stroke="#71839e"
                tick={{ fill: "#91a0b8", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                minTickGap={24}
              />
              <YAxis
                stroke="#71839e"
                tick={{ fill: "#91a0b8", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={formatCompactNumber}
                width={64}
              />
              <Tooltip
                formatter={(value) => [formatCurrency(value, vsCurrency), "Price"]}
                contentStyle={{
                  background: "#111d30",
                  border: "1px solid #293b56",
                  borderRadius: 10,
                  color: "#e8edf7",
                }}
                labelStyle={{ color: "#91a0b8" }}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#4b91f1"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: "#4b91f1", stroke: "#dceaff", strokeWidth: 2 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export default CoinChart;
