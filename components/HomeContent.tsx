"use client";

import { useMemo, useState } from "react";
import NumberInputForm from "./NumberInputForm";
import TreeDiagram from "./TreeDiagram";
import { BinaryTreeSorter, binaryTreeSort } from "@/lib/bst";

type Props = {
  cppCode: string;
};

export default function HomeContent({ cppCode }: Props) {
  const [numbers, setNumbers] = useState<number[]>([12, 5, 7, 3, 19, 4, 11]);

  const [sorted, treeRoot] = useMemo(() => {
    const sorter = new BinaryTreeSorter();
    numbers.forEach((value) => sorter.insert(value));
    return [sorter.inOrder(), sorter.getRoot()] as const;
  }, [numbers]);

  return (
    <main
      style={{
        maxWidth: "960px",
        margin: "0 auto",
        padding: "4rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "2.5rem"
      }}
    >
      <section style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", margin: 0 }}>
          Binary Search Tree Sort
        </h1>
        <p style={{ fontSize: "1.1rem", color: "var(--muted)", margin: 0 }}>
          Build a balanced-focused binary search tree to sort numbers with
          logarithmic insertions (average case) and linear in-order traversal.
          Enter your own dataset to see the process.
        </p>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr)",
          gap: "1.5rem"
        }}
      >
        <NumberInputForm onSubmit={setNumbers} />
        <TreeDiagram root={treeRoot} />
        <div
          style={{
            background: "var(--card-bg)",
            borderRadius: "1rem",
            padding: "1.5rem",
            boxShadow: "0 20px 30px -20px rgba(15, 23, 42, 0.3)",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem"
          }}
        >
          <h2 style={{ margin: 0, fontSize: "1.5rem" }}>Sorted Output</h2>
          <p style={{ color: "var(--muted)", margin: 0 }}>
            In-order traversal yields the sorted result in O(n).
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem"
            }}
          >
            {sorted.map((value, index) => (
              <span
                key={`${value}-${index}`}
                style={{
                  background: "#eff6ff",
                  color: "#1d4ed8",
                  padding: "0.4rem 0.75rem",
                  borderRadius: "999px",
                  fontWeight: 600
                }}
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          background: "var(--card-bg)",
          borderRadius: "1rem",
          padding: "1.5rem",
          boxShadow: "0 20px 30px -20px rgba(15, 23, 42, 0.3)",
          display: "flex",
          flexDirection: "column",
          gap: "1rem"
        }}
      >
        <h2 style={{ margin: 0, fontSize: "1.5rem" }}>
          C++ Reference Implementation
        </h2>
        <p style={{ color: "var(--muted)", margin: 0 }}>
          Average-case complexity: O(n log n) for building the tree via
          insertions, O(n) for extraction through in-order traversal.
        </p>
        <pre
          style={{
            maxHeight: "460px",
            overflow: "auto",
            background: "#0f172a",
            color: "#e2e8f0",
            padding: "1.5rem",
            borderRadius: "1rem",
            fontSize: "0.9rem",
            lineHeight: 1.6
          }}
        >
          <code>{cppCode}</code>
        </pre>
      </section>
    </main>
  );
}
