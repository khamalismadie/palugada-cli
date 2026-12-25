# Palugada CLI

Universal CLI: 1001 arcade games + clock + pet + calculator + news for any CLI.

## Features
- **Status**: RAM/Disk in a pulsing neon box (`#00FFFF` ↔ `#0B4F5A`)
- **Clock**: `HH:MM:SS` scrolling in the footer
- **Pet**: ASCII Tamagotchi in the sidebar (mood, hunger, fun)
- **Arcade**: 8 genres × 1001 variants (runner, snake, paddle, shooter, stack, maze, crossing, memory)
  - `/game` — genre menu
  - `/game random` — random game
  - `/game <seed>` — specific game
- **Calculator**: `/calc 1+2*3` → result, `/calc mem <n>` → store/recall
- **News**: `/news` — latest news (RSS/MCP), refreshes every 15 minutes, caches last 10 headlines
- **Controls**: `arrow` + `z` + `space` + `escape`

## Install

### Via npm
```bash
npm install khamal/palugada-cli
```

### Local plugin (OpenCode)
Add to `~/.config/opencode/cli.json`:
```json
{
  "plugins": ["/path/to/palugada-cli"]
}
```

## Preview
```
│ RAM ▰▰▰▰ 100%  ✦  DISK ▰▰▰▰ 92%    │
```

## License
MIT — fork and modify the arcade engine freely.
