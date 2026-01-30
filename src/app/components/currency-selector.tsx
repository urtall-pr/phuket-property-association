"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

type Currency = "THB" | "USD" | "EUR" | "RUB";

const CURRENCIES: Currency[] = ["THB", "USD", "EUR", "RUB"];
const CURRENCY_SYMBOLS: Record<Currency, string> = {
  THB: "฿",
  USD: "$",
  EUR: "€",
  RUB: "₽",
};
const CURRENCY_NAMES: Record<Currency, string> = {
  THB: "Тайский бат",
  USD: "Доллар США",
  EUR: "Евро",
  RUB: "Российский рубль",
};

export function CurrencySelector() {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>("THB");

  useEffect(() => {
    const saved = localStorage.getItem("preferred-currency") as Currency;
    if (saved && CURRENCIES.includes(saved)) {
      setSelectedCurrency(saved);
    }
  }, []);

  const handleCurrencyChange = (currency: Currency) => {
    setSelectedCurrency(currency);
    localStorage.setItem("preferred-currency", currency);
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          {CURRENCY_SYMBOLS[selectedCurrency]} {selectedCurrency}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {CURRENCIES.map((currency) => (
          <DropdownMenuItem
            key={currency}
            onClick={() => handleCurrencyChange(currency)}
            className="flex items-center gap-2"
          >
            <span className="font-medium">{CURRENCY_SYMBOLS[currency]}</span>
            <span>{currency}</span>
            <span className="text-gray-500 text-xs ml-auto">
              {CURRENCY_NAMES[currency]}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
