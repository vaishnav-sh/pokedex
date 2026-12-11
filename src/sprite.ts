import { PNG } from "pngjs";

export function pngToHalfBlocks(buf: Buffer, opts: { maxWidth?: number; flip?: boolean } = {}): string[] {
  const png = PNG.sync.read(buf);
  const { width, height, data } = png;
  const alphaAt = (x: number, y: number) => data[(y * width + x) * 4 + 3];

  let minX = width, minY = height, maxX = -1, maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (alphaAt(x, y) > 127) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return [];

  const w = maxX - minX + 1;
  const scale = opts.maxWidth ? Math.max(1, Math.ceil(w / opts.maxWidth)) : 1;
  const outW = Math.ceil(w / scale);
  const outH = Math.ceil((maxY - minY + 1) / scale);

  const px = (x: number, y: number): [number, number, number, number] | null => {
    if (y >= outH) return null;
    const sx = minX + (opts.flip ? outW - 1 - x : x) * scale;
    const sy = minY + y * scale;
    if (sx > maxX || sy > maxY) return null;
    const i = (sy * width + sx) * 4;
    return data[i + 3] > 127 ? [data[i], data[i + 1], data[i + 2], data[i + 3]] : null;
  };

  const fg = (c: number[]) => `\x1b[38;2;${c[0]};${c[1]};${c[2]}m`;
  const bg = (c: number[]) => `\x1b[48;2;${c[0]};${c[1]};${c[2]}m`;

  const rows: string[] = [];
  for (let y = 0; y < outH; y += 2) {
    let line = "";
    for (let x = 0; x < outW; x++) {
      const top = px(x, y);
      const bot = px(x, y + 1);
      if (top && bot) line += fg(top) + bg(bot) + "▀";
      else if (top) line += "\x1b[49m" + fg(top) + "▀";
      else if (bot) line += "\x1b[49m" + fg(bot) + "▄";
      else line += "\x1b[0m ";
    }
    rows.push(line + "\x1b[0m");
  }
  return rows;
}
