# opencode-ram-disk-status

Plugin TUI untuk [OpenCode](https://opencode.ai) yang menampilkan pemakaian RAM dan disk di footer CLI, dalam kotak neon dengan teks bergulir seperti ticker berita.

```
╭────────────────────────────────────╮
│ RAM ▰▰▰▰ 100%  ✦  DISK ▰▰▰▰ 92%    │
╰────────────────────────────────────╯
```

- Border neon berdenyut terang/gelap (`#00FFFF` ↔ `#0B4F5A`) tiap 1,2 detik, latar gelap.
- Teks status bergeser 1 kolom tiap 250 ms di lebar tetap 34 kolom.
- Bar 4 blok + warna per pemakaian: `<80%` biru neon, `≥80%` oranye, `≥90%` merah.
- RAM dibaca dari `node:os`, disk dari `df -Pk <location>` (macOS/Linux). Status refresh tiap 5 detik.

Kotak border menambah 2 baris tinggi footer; OpenCode menyembunyikan footer saat terminal <14 baris / <44 kolom.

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
