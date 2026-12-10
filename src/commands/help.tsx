import { Box, Text } from "ink";
import { State } from "../state.js";
import { Panel, show } from "../ui.js";

export async function commandhelp(state: State) {
  show(
    <Panel title="Welcome to the Pokedex!">
      {Object.values(state.commands).map(({ name, description }) => (
        <Box key={name}>
          <Box width={10}><Text color="cyan">{name}</Text></Box>
          <Text dimColor>{description}</Text>
        </Box>
      ))}
    </Panel>,
  );
}
