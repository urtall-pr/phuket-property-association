"use client";

import { useEffect, useState } from "react";

type Currency = "THB" | "USD" | "EUR" | "RUB";

const EXCHANGE_RATES = {
  THB: 1,
  USD: 0.0286,
  EUR: 0.0263,
  RUB: 2.57,
} as const;

const CURRENCY_FORMATS = {
  THB: new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }),
  USD: new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }),
  EUR: new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }),
  RUB: new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }),
} as const;

interface PriceDisplayProps {
  amount: number;
  className?: string;
}

export function PriceDisplay({ amount, className = "" }: PriceDisplayProps) {
  const [currency, setCurrency] = useState<Currency>("THB");

  useEffect(() => {
    const saved = localStorage.getItem("preferred-currency") as Currency;
    if (saved && ["THB", "USD", "EUR", "RUB"].includes(saved)) {
      setCurrency(saved);
    }
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem("preferred-currency") as Currency;
      if (saved) {
        setCurrency(saved);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const convertedAmount = amount * EXCHANGE_RATES[currency];
  const formattedPrice = CURRENCY_FORMATS[currency].format(convertedAmount);

  return <span className={`font-semibold ${className}`}>{formattedPrice}</span>;
}
