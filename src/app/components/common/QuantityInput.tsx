"use client";

import { useState } from "react";

interface QuantityInputProps {
  initialValue?: number;
  min?: number;
  max?: number;
  onChange?: (val: number) => void;
}

export default function QuantityInput({
  initialValue = 1,
  min = 1,
  max = 10,
  onChange,
}: QuantityInputProps) {
  const [qty, setQty] = useState(initialValue);

  const updateQty = (val: number) => {
    const newQty = Math.max(min, Math.min(max, val));
    setQty(newQty);
    if (onChange) onChange(newQty);
  };

  return (
    <span className="quantity-basket">
      <span className="qty">
        <button
          type="button"
          className="qtyminus"
          aria-hidden="true"
          onClick={() => updateQty(qty - 1)}
        >
          −
        </button>

        <input
          type="number"
          name="qty"
          min={min}
          max={max}
          step="1"
          value={qty}
          onChange={(e) => updateQty(parseInt(e.target.value) || min)}
        />

        <button
          type="button"
          className="qtyplus"
          aria-hidden="true"
          onClick={() => updateQty(qty + 1)}
        >
          +
        </button>
      </span>
    </span>
  );
}

