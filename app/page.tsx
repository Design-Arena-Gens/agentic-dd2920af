import fs from "node:fs/promises";
import path from "node:path";
import HomeContent from "@/components/HomeContent";

async function loadCppCode() {
  const filePath = path.join(process.cwd(), "cpp", "binary_tree_sort.cpp");
  return fs.readFile(filePath, "utf8");
}

export default async function Page() {
  const cppCode = await loadCppCode();
  return <HomeContent cppCode={cppCode} />;
}
