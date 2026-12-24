import { execFile } from "node:child_process"
import { freemem, totalmem } from "node:os"
import { createSignal } from "solid-js"
import { Plugin } from "@opencode/plugin/tui"

const INNER = 42
const TRACK = 38
const pct = (used: number, total: number) => (total > 0 ? Math.round((used / total) * 100) : NaN)
const neon = (v: number) => (v >= 90 ? "#FF4D6D" : v >= 80 ? "#FFB84D" : "#66FFFF")
const bar = (v: number) => {
  const filled = Number.isFinite(v) ? Math.round(v / 25) : 0
  return "▰".repeat(filled) + "▱".repeat(4 - filled)
}
const fmt = (v: number) => (Number.isFinite(v) ? `${v}%` : "?")
const clock = () => new Date().toTimeString().slice(0, 8)

function disk(dir: string, done: (value: number) => void) {
  execFile("df", ["-Pk", dir], { encoding: "utf8" }, (err, stdout) => {
    if (err) return done(NaN)
    const [, , used, avail] = stdout.trim().split("\n")[1]?.split(/\s+/) ?? []
    done(pct(Number(used), Number(used) + Number(avail)))
  })
}

export default Plugin.define({
  id: "ram-disk-status",
  setup(context) {
    const dir = context.location?.current?.directory ?? process.cwd()
    const [usage, setUsage] = createSignal({ ram: pct(totalmem() - freemem(), totalmem()), disk: NaN })
    const [offset, setOffset] = createSignal(0)
    const [step, setStep] = createSignal(0)
    const [open, setOpen] = createSignal(false)
    const [game, setGame] = createSignal({ running: false, score: 0, jump: 0, obstacle: TRACK })
    const [saved, setSaved] = context.storage.store("ram-disk-status", {
      initial: { food: 80, fun: 80, at: Date.now(), hi: 0 },
    })

    const mood = () => {
      const stress = Math.max(usage().ram, usage().disk) >= 90 ? 20 : 0
      const v = (saved.food + saved.fun) / 2 - stress
      return v >= 60 ? "(•‿•)" : v >= 30 ? "(•_•)" : "(>_<)"
    }
    const status = () =>
      `RAM ${bar(usage().ram)} ${fmt(usage().ram)}  ✦  DISK ${bar(usage().disk)} ${fmt(usage().disk)}  ✦  ${clock()}  ✦  ${mood()}   `
    const ticker = () => {
      const s = status()
      const i = offset() % s.length
      return (s + s + s).slice(i, i + INNER)
    }

    const refresh = () => {
      setUsage((u) => ({ ...u, ram: pct(totalmem() - freemem(), totalmem()) }))
      const now = Date.now()
      const mins = Math.max(0, (now - saved.at) / 60000)
      if (mins > 0) {
        setSaved({
          food: Math.max(0, Math.round(saved.food - mins * 0.5)),
          fun: Math.max(0, Math.round(saved.fun - mins * 0.3)),
          at: now,
        })
      }
      // disk() stays async-guarded so overlapping 5s refreshes cannot race
      disk(dir, (value) => setUsage((u) => ({ ...u, disk: value })))
    }
    refresh()

    const fast = setInterval(() => {
      setOffset((o) => o + 1)
      setStep((s) => s + 1)
      const g = game()
      if (!g.running || !open()) return
      const jump = Math.max(0, g.jump - 1)
      const obstacle = g.obstacle - 1
      if (obstacle <= 4) {
        if (!jump) {
          setGame({ running: false, score: g.score, jump: 0, obstacle: TRACK })
          if (g.score > saved.hi) setSaved({ hi: g.score })
          return
        }
        setGame({ running: true, score: g.score + 1, jump: 0, obstacle: TRACK })
      } else {
        setGame({ ...g, jump, obstacle })
      }
    }, 250)
    const slow = setInterval(refresh, 5000)
    fast.unref?.()
    slow.unref?.()

    const jump = () => {
      const g = game()
      if (!g.running) setGame({ running: true, score: 0, jump: 2, obstacle: TRACK })
      else if (!g.jump) setGame({ ...g, jump: 2 })
    }
    const playGame = () => {
      setOpen(true)
      setGame({ running: true, score: 0, jump: 0, obstacle: TRACK })
      context.ui.router.navigate({ type: "plugin", name: "neon-jump" })
    }

    context.ui.router.register({
      name: "neon-jump",
      render: () => (
        <box flexDirection="column" paddingLeft={2} paddingRight={2} paddingTop={1} flexShrink={0}>
          <text fg="#00FFFF">{`NEON JUMP   score ${game().score}  hi ${saved.hi}   [space] lompat  [escape] keluar`}</text>
          <text fg={game().jump ? "#FFB84D" : "#66FFFF"}>
            {" ".repeat(game().jump ? 8 : 4) + (game().jump ? "^" : "▲") + " ".repeat(Math.max(0, game().obstacle - (game().jump ? 9 : 5))) + "▰"}
          </text>
          <text fg="#0B4F5A">{"─".repeat(TRACK + 2)}</text>
          <text fg={context.theme.text.muted}>
            {game().running ? "Hindari blok ▰ dengan lompat tepat waktu." : `Game over — skor ${game().score}. [space] main lagi`}
          </text>
        </box>
      ),
    })

    context.ui.slot({
      append: "home.footer.status",
      render: () => (
        <box
          width={INNER + 4}
          flexShrink={0}
          borderStyle="rounded"
          borderColor={step() % 5 < 3 ? "#00FFFF" : "#0B4F5A"}
          backgroundColor="#0A0F14"
          paddingLeft={1}
          paddingRight={1}
          overflow="hidden"
        >
          <text fg={neon(Math.max(usage().ram, usage().disk))}>{ticker()}</text>
        </box>
      ),
    })

    context.ui.slot({
      append: "prompt.footer.status",
      render: () => (
        <text fg={step() % 5 < 3 ? "#66FFFF" : "#0B4F5A"}>{`PET ${mood()} ♥${bar(saved.food)} ✦${bar(saved.fun)}`}</text>
      ),
    })

    context.keymap.layer(() => ({
      mode: "global",
      commands: [
        { id: "ram-disk.game", title: "Neon Jump", group: "Fun", slash: { name: "game" }, palette: true, run: playGame },
        {
          id: "ram-disk.feed",
          title: "Feed pet",
          group: "Fun",
          slash: { name: "pet feed" },
          run: () => setSaved({ food: Math.min(100, saved.food + 20), at: Date.now() }),
        },
        {
          id: "ram-disk.play",
          title: "Play with pet",
          group: "Fun",
          slash: { name: "pet play" },
          run: () => setSaved({ fun: Math.min(100, saved.fun + 20), at: Date.now() }),
        },
        ...(open()
          ? [
              { id: "ram-disk.jump", bind: "space", title: "Jump", group: "Fun", run: jump },
              {
                id: "ram-disk.exit",
                bind: "escape",
                title: "Exit Neon Jump",
                group: "Fun",
                run: () => {
                  setOpen(false)
                  context.ui.router.navigate({ type: "home" })
                },
              },
            ]
          : []),
      ],
    }))

    return () => {
      clearInterval(fast)
      clearInterval(slow)
    }
  },
})
