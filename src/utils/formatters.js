const currencyLocales = "en-US";

export function formatNumber(value, options = {}) {
  if (value === null || value === undefined || value === "") return "—";

  const number = Number(value);
  if (!Number.isFinite(number)) return "—";

  return new Intl.NumberFormat(currencyLocales, {
    maximumFractionDigits: 2,
    ...options,
  }).format(number);
}

export function formatCurrency(value, currency = "usd") {
  if (value === null || value === undefined || value === "") return "—";

  const number = Number(value);
  if (!Number.isFinite(number)) return "—";

  return new Intl.NumberFormat(currencyLocales, {
    style: "currency",
    currency: String(currency).toUpperCase(),
    maximumFractionDigits: number < 1 ? 6 : 2,
  }).format(number);
}

export function formatCompactNumber(value) {
  if (value === null || value === undefined || value === "") return "—";

  const number = Number(value);
  if (!Number.isFinite(number)) return "—";

  return new Intl.NumberFormat(currencyLocales, {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(number);
}

export function formatPercent(value) {
  if (value === null || value === undefined || value === "") return "—";

  const number = Number(value);
  if (!Number.isFinite(number)) return "—";

  return `${number > 0 ? "+" : ""}${formatNumber(number, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`;
}

export function getFriendlyErrorMessage(error, fallback = "Something went wrong.") {
  const status = error?.response?.status;

  if (status === 429) {
    return "The service is receiving too many requests. Please wait a moment and try again.";
  }

  if (status === 401 || status === 403) {
    return "We couldn't access the market data. Please check the API configuration or try again later.";
  }

  if (status === 404) {
    return "We couldn't find this cryptocurrency. Check the selection and try again.";
  }

  if (status >= 500) {
    return "The market data service is temporarily unavailable. Please try again in a few minutes.";
  }

  if (error?.code === "ERR_NETWORK" || !error?.response) {
    return "We couldn't connect to the market data service. Check your internet connection and try again.";
  }

  return fallback;
}
