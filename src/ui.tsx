import type { ReactNode } from "react";
import { Box, Text, renderToString } from "ink";

export function show(node: ReactNode) {
  console.log(renderToString(node, { columns: process.stdout.columns ?? 80 }));
}

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box flexDirection="column" borderStyle="round" borderColor="red" paddingX={1}>
      <Text bold color="red">{title}</Text>
      {children}
    </Box>
  );
}

export function List({ items }: { items: string[] }) {
  return (
    <Box flexDirection="column">
      {items.map((item) => <Text key={item}>• {item}</Text>)}
    </Box>
  );
}

export function Message({ color = "yellow", children }: { color?: string; children: ReactNode }) {
  return <Text color={color}>{children}</Text>;
}

export const TYPE_COLORS: Record<string, string> = {
  normal: "#A8A77A", fire: "#EE8130", water: "#6390F0", electric: "#F7D02C",
  grass: "#7AC74C", ice: "#96D9D6", fighting: "#C22E28", poison: "#A33EA1",
  ground: "#E2BF65", flying: "#A98FF3", psychic: "#F95587", bug: "#A6B91A",
  rock: "#B6A136", ghost: "#735797", dragon: "#6F35FC", dark: "#705746",
  steel: "#B7B7CE", fairy: "#D685AD",
};

export function TypeBadge({ type }: { type: string }) {
  return (
    <Text backgroundColor={TYPE_COLORS[type] ?? "gray"} color="black" bold>
      {` ${type.toUpperCase()} `}
    </Text>
  );
}

export function StatBar({ label, value, width = 24 }: { label: string; value: number; width?: number }) {
  const filled = Math.min(width, Math.round((value / 160) * width));
  const color = value < 50 ? "#F34444" : value < 80 ? "#FF7F0F" : value < 100 ? "#FFDD57" : "#A0E515";
  return (
    <Box>
      <Box width={9}><Text dimColor>{label}</Text></Box>
      <Box width={4} justifyContent="flex-end" marginRight={1}><Text bold>{value}</Text></Box>
      <Text color={color}>{"█".repeat(filled)}</Text>
      <Text color="gray">{"·".repeat(width - filled)}</Text>
    </Box>
  );
}
