import { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
}) {
  const amountInputId = useId();

  return (
    <div className="bg-white/40 backdrop-blur-md border border-white/30 rounded-xl p-4 flex gap-4 shadow-sm">
      {/* Amount */}
      <div className="flex-1">
        <label
          htmlFor={amountInputId}
          className="block text-xs font-medium text-gray-600 mb-1"
        >
          {label}
        </label>

        <input
          id={amountInputId}
          type="number"
          value={amount}
          disabled={amountDisable}
          placeholder="0.00"
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
          className="w-full bg-transparent text-lg font-semibold outline-none disabled:text-gray-500"
        />
      </div>

      {/* Currency */}
      <div className="w-32 text-right">
        <p className="text-xs font-medium text-gray-600 mb-1">Currency</p>

        <select
          value={selectCurrency}
          disabled={currencyDisable}
          onChange={(e) =>
            onCurrencyChange && onCurrencyChange(e.target.value)
          }
          className="w-full bg-white/70 rounded-lg px-2 py-1 text-sm font-semibold cursor-pointer outline-none hover:bg-white transition"
        >
          {currencyOptions.length === 0 ? (
            <option>Loading...</option>
          ) : (
            currencyOptions.map((currency) => (
              <option key={currency} value={currency}>
                {currency.toUpperCase()}
              </option>
            ))
          )}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
