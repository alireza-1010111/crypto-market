import { useNavigate } from "react-router-dom";
import { TailSpin } from "react-loader-spinner";
import styles from "./CoinTable.module.css";
import { formatCurrency, formatPercent } from "../../utils/formatters";

function CoinTable({ coins, vsCurrency, loading, error, onRetry }) {
  const navigate = useNavigate();

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th></th>
            <th>Currency Name</th>
            <th>Price</th>
            <th>24-hour change</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td className={styles.statusCell} colSpan={4}>
                <TailSpin width="42px" height="42px" color="#397deb" />
                <span>Loading market data...</span>
              </td>
            </tr>
          ) : error ? (
            <tr>
              <td className={styles.statusCell} colSpan={4}>
                <p>{error}</p>
                <button className={styles.retryButton} onClick={onRetry} type="button">
                  Try again
                </button>
              </td>
            </tr>
          ) : coins.length === 0 ? (
            <tr>
              <td className={styles.statusCell} colSpan={4}>
                No market data is available right now.
              </td>
            </tr>
          ) : (
            coins.map((coin) => {
              const priceChange = coin.price_change_percentage_24h;

              return (
                <tr
                  key={coin.id}
                  onClick={() => navigate(`/coins/${coin.id}`)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") navigate(`/coins/${coin.id}`);
                  }}
                  tabIndex={0}
                  style={{ cursor: "pointer" }}
                >
                  <td>
                    <img src={coin.image} alt={`${coin.name} logo`} />
                  </td>
                  <td>{coin.name || "Unknown asset"}</td>
                  <td>{formatCurrency(coin.current_price, vsCurrency)}</td>
                  <td
                    className={
                      priceChange == null
                        ? ""
                        : priceChange >= 0
                          ? styles.positive
                          : styles.negative
                    }
                  >
                    {formatPercent(priceChange)}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CoinTable;
