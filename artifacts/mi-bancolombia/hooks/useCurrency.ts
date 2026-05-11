import { useApp } from "@/context/AppContext";

export function formatMoney(
  amount: number,
  currencyCode: string,
  currencySymbol: string = "$",
  absolute = true
): string {
  const val = absolute ? Math.abs(amount) : amount;
  try {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  } catch {
    return `${currencySymbol}${Math.abs(val).toLocaleString("es-CO")}`;
  }
}

export function useCurrency() {
  const { accounts, currentUser } = useApp();

  const primaryAccount = accounts.find((a) => a.status === "active") ?? accounts[0];
  const currencyCode = primaryAccount?.currencyCode ?? currentUser?.currencyCode ?? "COP";
  const currencySymbol = primaryAccount?.currencySymbol ?? currentUser?.currencySymbol ?? "$";
  const currencyName = primaryAccount?.currency ?? "Peso colombiano";

  const formatAmount = (amount: number, abs = true): string =>
    formatMoney(amount, currencyCode, currencySymbol, abs);

  const getCurrencyForAccount = (accountId: string): { code: string; symbol: string } => {
    const acc = accounts.find((a) => a.id === accountId);
    return { code: acc?.currencyCode ?? currencyCode, symbol: acc?.currencySymbol ?? currencySymbol };
  };

  return { formatAmount, currencyCode, currencySymbol, currencyName, getCurrencyForAccount };
}
