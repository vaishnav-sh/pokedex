import { Box, Text } from "ink";
import { State } from "../state.js";
import { pngToHalfBlocks } from "../sprite.js";
import { Message, StatBar, TYPE_COLORS, TypeBadge, show } from "../ui.js";

const STAT_LABELS: Record<string, string> = {
  hp: "HP", attack: "Attack", defense: "Defense",
  "special-attack": "Sp. Atk", "special-defense": "Sp. Def", speed: "Speed",
};

export async function commandInspect(state: State, ...args: string[]) {
  const [pokemonName] = args;
  if (!state.pokedex.hasOwnProperty(pokemonName)) {
    return show(<Message>you have not caught that pokemon</Message>);
  }

  const pokemon = state.pokedex[pokemonName];
  const accent = TYPE_COLORS[pokemon.types[0]?.type.name] ?? "white";

  let sprite: string[] = [];
  try {
    const png = await state.pokeInstance.fetchImage(pokemon.sprites.front_default);
    sprite = pngToHalfBlocks(png, { maxWidth: 24 });
  } catch {}

  show(
    <Box gap={2}>
      <Box borderStyle="round" borderColor={accent} paddingX={1} minWidth={26} justifyContent="center">
        <Box flexDirection="column">
          {sprite.length ? sprite.map((row, i) => <Text key={i}>{row}</Text>) : <Text dimColor>(no sprite)</Text>}
        </Box>
      </Box>

      <Box flexDirection="column" marginTop={1}>
        <Text bold color={accent}>{pokemon.name.toUpperCase()}</Text>
        <Box gap={1} marginY={1}>
          {pokemon.types.map(({ type }) => <TypeBadge key={type.name} type={type.name} />)}
        </Box>
        <Text>
          <Text dimColor>Height </Text>{(pokemon.height / 10).toFixed(1)} m
          <Text dimColor>  Weight </Text>{(pokemon.weight / 10).toFixed(1)} kg
        </Text>
        <Box flexDirection="column" marginTop={1}>
          {pokemon.stats.map(({ base_stat, stat }) => (
            <StatBar key={stat.name} label={STAT_LABELS[stat.name] ?? stat.name} value={base_stat} />
          ))}
        </Box>
      </Box>
    </Box>,
  );
}
