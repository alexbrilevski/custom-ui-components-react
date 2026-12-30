import { useEffect, useState } from "react";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState<number>(1);
  const [fromCur, setFromCur] = useState<string>("EUR");
  const [toCur, setToCur] = useState<string>("USD");
  const [converted, setConverted] = useState<string | number>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(
    function () {
      async function convert() {
        try {
          setIsLoading(true);
          const res = await fetch(
            `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCur}&to=${toCur}`
          );
          const data = await res.json();
          setConverted(data.rates[toCur]);
        }
        catch (error: unknown) {
          console.log(error instanceof Error ? error.message : "Something went wrong");
        }
        finally {
          setIsLoading(false);
        }
      }

      if (fromCur === toCur) return setConverted(amount);
      convert();
    },
    [amount, fromCur, toCur]
  );

  return (
    <div>
      <input
        type="text"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        disabled={isLoading}
      />
      <select
        value={fromCur}
        onChange={(e) => setFromCur(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select
        value={toCur}
        onChange={(e) => setToCur(e.target.value)}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <p>
        {converted} {toCur}
      </p>
    </div>
  );
}
