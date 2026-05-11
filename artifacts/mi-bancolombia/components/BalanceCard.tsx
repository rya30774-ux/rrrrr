import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";
import { formatMoney } from "@/hooks/useCurrency";

const C = Colors.light;

export function BalanceCard() {
  const { accounts, balanceVisible, toggleBalanceVisible } = useApp();

  if (accounts.length === 0) {
    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <View>
            <Text style={styles.label}>Saldo total disponible</Text>
            <Text style={styles.accountNum}>Sin cuenta activa</Text>
          </View>
          <TouchableOpacity onPress={toggleBalanceVisible} style={styles.eyeBtn}>
            <Feather name="eye" size={20} color="#1C1C1E" />
          </TouchableOpacity>
        </View>
        <View style={styles.balanceRow}>
          <Text style={styles.balance}>$ 0</Text>
        </View>
        <View style={styles.accounts}>
          <Text style={{ fontSize: 13, color: "rgba(0,0,0,0.5)", fontFamily: "Inter_400Regular" }}>
            Tu cuenta será activada pronto
          </Text>
        </View>
      </View>
    );
  }

  const main = accounts[0];
  const primaryCurrencyCode = main.currencyCode ?? "COP";
  const primaryCurrencySymbol = main.currencySymbol ?? "$";

  const total = accounts
    .filter((a) => a.currencyCode === primaryCurrencyCode)
    .reduce((s, a) => s + a.balance, 0);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.label}>Saldo total disponible</Text>
          <Text style={styles.accountNum}>{main.number} · {main.currency ?? "Peso colombiano"}</Text>
        </View>
        <TouchableOpacity onPress={toggleBalanceVisible} style={styles.eyeBtn}>
          <Feather
            name={balanceVisible ? "eye" : "eye-off"}
            size={20}
            color="#1C1C1E"
          />
        </TouchableOpacity>
      </View>
      <View style={styles.balanceRow}>
        {balanceVisible ? (
          <Text style={styles.balance}>
            {formatMoney(total, primaryCurrencyCode, primaryCurrencySymbol)}
          </Text>
        ) : (
          <Text style={styles.balance}>{primaryCurrencySymbol} •••••••</Text>
        )}
      </View>
      <View style={styles.accounts}>
        {accounts.map((acc) => (
          <View key={acc.id} style={styles.accountItem}>
            <View>
              <Text style={styles.accountName}>{acc.name}</Text>
              {acc.currencyCode !== primaryCurrencyCode && (
                <Text style={styles.accountCurrency}>{acc.currencyCode} · {acc.currency}</Text>
              )}
            </View>
            {balanceVisible ? (
              <Text style={styles.accountBalance}>
                {formatMoney(acc.balance, acc.currencyCode ?? "COP", acc.currencySymbol ?? "$")}
              </Text>
            ) : (
              <Text style={styles.accountBalance}>{acc.currencySymbol ?? "$"} •••••</Text>
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.yellow,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    color: "rgba(0,0,0,0.6)",
    fontFamily: "Inter_400Regular",
  },
  accountNum: {
    fontSize: 12,
    color: "#1C1C1E",
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  eyeBtn: { padding: 4 },
  balanceRow: { marginBottom: 16 },
  balance: {
    fontSize: 30,
    fontWeight: "700",
    color: "#1C1C1E",
    fontFamily: "Inter_700Bold",
  },
  accounts: {
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.12)",
    paddingTop: 12,
    gap: 6,
  },
  accountItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  accountName: {
    fontSize: 13,
    color: "rgba(0,0,0,0.7)",
    fontFamily: "Inter_400Regular",
  },
  accountCurrency: {
    fontSize: 10,
    color: "rgba(0,0,0,0.5)",
    fontFamily: "Inter_400Regular",
  },
  accountBalance: {
    fontSize: 13,
    color: "#1C1C1E",
    fontFamily: "Inter_600SemiBold",
  },
});
