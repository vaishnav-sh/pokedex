import { useState } from "react";
import { Box, Text, render, useApp, useInput } from "ink";
import { State } from "./state.js";
import { reopenREPL } from "./repl.js";
import { List, Panel, show } from "./ui.js";

const HEIGHT = 10;

function Select({ title, items }: { title: string; items: string[] }) {
  const { exit } = useApp();
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState<string | null>();

  const finish = (value: string | null) => {
    setDone(value);
    setTimeout(() => exit(value));
  };

  useInput((input, key) => {
    if (done !== undefined) return;
    if (key.upArrow) setIndex((i) => (i - 1 + items.length) % items.length);
    if (key.downArrow) setIndex((i) => (i + 1) % items.length);
    if (key.return) finish(items[index]);
    if (key.escape || input === "q" || (key.ctrl && input === "c")) finish(null);
  });

  if (done !== undefined) {
    return <Text dimColor>{title}: <Text color="cyan">{done ?? "cancelled"}</Text></Text>;
  }

  const height = Math.min(HEIGHT, items.length);
  const offset = Math.max(0, Math.min(index - Math.floor(height / 2), items.length - height));

  return (
    <Panel title={title}>
      {items.slice(offset, offset + height).map((item, i) => {
        const selected = offset + i === index;
        return <Text key={item} color={selected ? "cyan" : undefined}>{selected ? "❯" : " "} {item}</Text>;
      })}
      <Text dimColor>{index + 1}/{items.length} · ↑↓ move · enter select · esc cancel</Text>
    </Panel>
  );
}

export async function pick(state: State, title: string, items: string[]): Promise<string | null> {
  if (!process.stdin.isTTY || items.length === 0) {
    show(<Panel title={title}><List items={items} /></Panel>);
    return null;
  }

  state.readLine.close();
  process.stdin.resume();
  const app = render(<Select title={title} items={items} />, { exitOnCtrlC: false, patchConsole: false });
  const choice = (await app.waitUntilExit()) as string | null;
  reopenREPL(state);
  return choice;
}
