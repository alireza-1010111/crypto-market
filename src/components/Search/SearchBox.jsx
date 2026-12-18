import { Link } from "react-router-dom";
import { TailSpin } from "react-loader-spinner";
import styles from "./SearchBox.module.css";

function SearchBox({
  search,
  setSearch,
  searchResult,
  loading,
  error,
  onRetry,
}) {
  const hasQuery = Boolean(search.trim());

  return (
    <div className={styles.searchBox}>
      <input
        className={styles.searchInput}
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search cryptocurrencies..."
        aria-label="Search cryptocurrencies"
      />

      {hasQuery && (
        <div className={styles.results} aria-live="polite">
          {loading ? (
            <div className={styles.statusMessage}>
              <TailSpin width="28px" height="28px" color="#397deb" />
              <span>Searching cryptocurrencies...</span>
            </div>
          ) : error ? (
            <div className={styles.statusMessage}>
              <p>{error}</p>
              <button type="button" className={styles.retryButton} onClick={onRetry}>
                Try again
              </button>
            </div>
          ) : searchResult.length > 0 ? (
            <ul className={styles.resultList}>
              {searchResult.map((coin) => (
                <li key={coin.id}>
                  <Link className={styles.resultItem} to={`/coins/${coin.id}`}>
                    <img src={coin.thumb} alt="" />
                    <span>{coin.name}</span>
                    {coin.symbol && <small>{coin.symbol.toUpperCase()}</small>}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.emptyResult}>
              No cryptocurrencies found. Try another name or symbol.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBox;
