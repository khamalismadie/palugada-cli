# opencode-ram-disk-status

Plugin TUI untuk [OpenCode](https://opencode.ai) yang menampilkan pemakaian RAM dan disk di footer CLI.

```
RAM 7.9/8.0G · DISK 90.2/225.8G
```

RAM dibaca dari `node:os`, disk dari `df -Pk <location>` (macOS/Linux). Status refresh tiap 5 detik.

## Pasang

Tambahkan ke `~/.config/opencode/cli.json`:

```json
{
  "plugins": ["opencode-ram-disk-status"]
}
```

Atau untuk plugin lokal tanpa install npm:

```json
{
  "plugins": ["/path/ke/folder/plugin"]
}
```

Plugin TUI-only; tidak perlu entri di `opencode.json`. Jalankan `/reload` setelah mengubah config.

## Lisensi

MIT
