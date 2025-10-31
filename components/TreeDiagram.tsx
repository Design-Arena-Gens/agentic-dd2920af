"use client";

import type { TreeNode } from "@/lib/bst";

type Props = {
  root: TreeNode | null;
};

const nodeStyle: React.CSSProperties = {
  minWidth: "3rem",
  padding: "0.6rem 0.8rem",
  borderRadius: "999px",
  background: "#1d4ed8",
  color: "#fff",
  textAlign: "center",
  fontWeight: 600,
  display: "inline-flex",
  justifyContent: "center"
};

const connectorStyle: React.CSSProperties = {
  width: "2px",
  height: "1.5rem",
  background: "#cbd5f5",
  margin: "0 auto"
};

function renderTree(node: TreeNode | null, depth = 0): React.ReactNode {
  if (!node) {
    return null;
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.75rem"
      }}
      key={`${node.value}-${depth}`}
    >
      <div style={nodeStyle}>{node.value}</div>
      {(node.left || node.right) && (
        <>
          <div style={connectorStyle} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              width: "100%",
              gap: "1.5rem"
            }}
          >
            <div style={{ justifySelf: "center" }}>
              {renderTree(node.left, depth + 1)}
            </div>
            <div style={{ justifySelf: "center" }}>
              {renderTree(node.right, depth + 1)}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function TreeDiagram({ root }: Props) {
  if (!root) {
    return (
      <div
        style={{
          padding: "1.5rem",
          textAlign: "center",
          color: "var(--muted)",
          fontSize: "0.95rem"
        }}
      >
        The binary search tree will appear here after sorting.
      </div>
    );
  }

  return (
    <div
      style={{
        background: "var(--card-bg)",
        borderRadius: "1rem",
        padding: "1.5rem",
        overflowX: "auto",
        boxShadow: "0 20px 30px -20px rgba(15, 23, 42, 0.35)"
      }}
    >
      <div style={{ minWidth: "18rem" }}>{renderTree(root)}</div>
    </div>
  );
}
