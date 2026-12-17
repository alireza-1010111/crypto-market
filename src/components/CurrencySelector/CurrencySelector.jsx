import styles from "./CurrencySelector.module.css";

function CurrencySelector({ vsCurrency, setVsCurrency }) {
  return (
    <div className={styles.toolbar}>
      <label className={styles.currencyLabel} htmlFor="currency-select">
        Display price based on
      </label>
      <select
        id="currency-select"
        className={styles.currencySelect}
        value={vsCurrency}
        onChange={(e) => setVsCurrency(e.target.value)}
      >
        <option value="usd">USD $</option>
        <option value="eur">EUR €</option>
        <option value="gbp">GBP £</option>
      </select>
    </div>
  );
}

export default CurrencySelector;
