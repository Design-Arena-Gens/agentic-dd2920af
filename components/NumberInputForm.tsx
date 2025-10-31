"use client";

import { useState } from "react";

type Props = {
  onSubmit: (numbers: number[]) => void;
};

export default function NumberInputForm({ onSubmit }: Props) {
  const [rawInput, setRawInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const numbers = rawInput
      .split(/[\s,]+/)
      .map((value) => value.trim())
      .filter(Boolean)
      .map(Number);

    if (numbers.some((value) => Number.isNaN(value))) {
      setError("Input must contain only numbers separated by space or comma.");
      return;
    }

    setError(null);
    onSubmit(numbers);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        background: "var(--card-bg)",
        padding: "1.5rem",
        borderRadius: "1rem",
        boxShadow: "0 20px 30px -20px rgba(15, 23, 42, 0.35)"
      }}
    >
      <label
        htmlFor="numbers"
        style={{ fontWeight: 600, fontSize: "1rem", color: "var(--muted)" }}
      >
        Enter numbers to sort
      </label>
      <textarea
        id="numbers"
        value={rawInput}
        onChange={(event) => setRawInput(event.target.value)}
        rows={3}
        placeholder="Example: 12 5 7 3 19"
        style={{
          width: "100%",
          padding: "0.75rem 1rem",
          borderRadius: "0.75rem",
          border: "1px solid #d1d5db",
          fontSize: "1rem",
          resize: "vertical",
          background: "#f9fafb"
        }}
      />
      {error && (
        <span style={{ color: "#dc2626", fontSize: "0.9rem" }}>{error}</span>
      )}
      <button
        type="submit"
        style={{
          background: "var(--accent)",
          color: "#fff",
          padding: "0.75rem 1rem",
          borderRadius: "0.75rem",
          border: "none",
          fontSize: "1rem",
          fontWeight: 600,
          cursor: "pointer",
          transition: "background 0.2s ease"
        }}
      >
        Sort with Binary Tree
      </button>
    </form>
  );
}
