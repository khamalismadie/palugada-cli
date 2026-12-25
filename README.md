# Palugada CLI

Universal CLI: 1001 arcade games + clock + pet + calculator + news untuk CLI mana juga.

## Fitur
- **Status**: RAM/Disk dalam kotak neon berdenyut (`#00FFFF` ↔ `#0B4F5A`)
- **Clock**: `HH:MM:SS` bergulir di footer
- **Pet**: Tamagotchi ASCII di sidebar (mood, kenyang, senang)
- **Arcade**: 8 genre × 1001 varian (runner, snake, paddle, shooter, stack, maze, crossing, memory)
  - `/game` — menu genre  
  - `/game random` — game acak  
  - `/game <seed>` — game spesifik  
- **Calculator**: `/calc 1+2*3` → hasil, `/calc mem <n>` → simpan/nyimpan
- **News**: `/news` — berita terkini (RSS/MCP), refresh tiap 15 menit, cache 10 berita terakhir
- **Controls**: `arrow` + `z` + `space` + `escape`

## Pasang

### Via npm
```bash
npm install khamal/palugada-cli
```

### Local plugin (OpenCode)
Tambahkan ke `~/.config/opencode/cli.json`:
```json
{
  "plugins": ["/path/to/palugada-cli"]
}
```

## Contoh Tampilan
```
╭────────────────────────────────────╮
│ RAM ▰▰▰▰ 100%  ✦  DISK ▰▰▰▰ 92%    │
╰────────────────────────────────────╯
```

## Lisensi
MIT — boleh fork + modifikasi arcade engine
