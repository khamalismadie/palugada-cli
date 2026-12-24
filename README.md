# opencode-ram-disk-status

Plugin TUI untuk [OpenCode](https://opencode.ai) yang menampilkan pemakaian RAM, disk, jam, dan tamagotchi di footer CLI, dalam kotak neon dengan teks bergulir seperti ticker berita plus mini-game.

```
╭────────────────────────────────────────────╮
│ RAM ▰▰▰▰ 100%  ✦  DISK ▰▰▰▰ 92%  ✦  13:59  │
╰────────────────────────────────────────────╯
PET (•‿•) ♥▰▰▰▱ ✦▰▰▰▱
```

- Border neon berdenyut terang/gelap (`#00FFFF` ↔ `#0B4F5A`), latar gelap.
- Teks status bergeser 1 kolom tiap 250 ms di lebar tetap 42 kolom.
- Bar 4 blok + warna per pemakaian: `<80%` biru neon, `≥80%` oranye, `≥90%` merah.
- Jam digital `HH:MM:SS` dan mood pet ikut bergulir di ticker.
- Pet di `prompt.footer.status`: wajah ASCII (`(•‿•)`, `(•_•)`, `(>_<)`), bar `♥` (kenyang) dan `✦` (senang), berkurang mengikuti waktu dan stres RAM/DISK ≥90%, tersimpan di storage OpenCode.
- Perintah: `/pet feed` (+20 kenyang), `/pet play` (+20 senang), `/game` buka **Neon Jump** — tekan `space` untuk lompat dari blok `▰`, `escape` keluar, skor tertinggi tersimpan.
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
