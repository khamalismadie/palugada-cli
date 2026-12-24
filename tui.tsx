import { execFile } from "node:child_process"
import { freemem, totalmem } from "node:os"
import { createSignal } from "solid-js"
import { Plugin } from "@opencode/plugin/tui"

const INNER = 34
const pct = (used: number, total: number) => (total > 0 ? Math.round((used / total) * 100) : NaN)
const neon = (v: number) => (v >= 90 ? "#FF4D6D" : v >= 80 ? "#FFB84D" : "#66FFFF")
const bar = (v: number) => {
  const filled = Number.isFinite(v) ? Math.round(v / 25) : 0
  return "▰".repeat(filled) + "▱".repeat(4 - filled)
}
const fmt = (v: number) => (Number.isFinite(v) ? `${v}%` : "?")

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
    const [bright, setBright] = createSignal(true)
    const status = () => {
      const { ram, disk } = usage()
      return `RAM ${bar(ram)} ${fmt(ram)}  ✦  DISK ${bar(disk)} ${fmt(disk)}   `
    }
    const ticker = () => {
      const s = status()
      const i = offset() % s.length
      return (s + s + s).slice(i, i + INNER)
    }
    let pending = false
    const refresh = () => {
      setUsage((u) => ({ ...u, ram: pct(totalmem() - freemem(), totalmem()) }))
      if (pending) return
      pending = true
      disk(dir, (value) => {
        pending = false
        setUsage((u) => ({ ...u, disk: value }))
      })
    }
    refresh()
    const timer = setInterval(refresh, 5000)
    const slide = setInterval(() => setOffset((o) => o + 1), 250)
    const pulse = setInterval(() => setBright((b) => !b), 1200)
    timer.unref?.()
    slide.unref?.()
    pulse.unref?.()
    context.ui.slot({
      append: "home.footer.status",
      render: () => (
        <box
          width={INNER + 4}
          flexShrink={0}
          borderStyle="rounded"
          borderColor={bright() ? "#00FFFF" : "#0B4F5A"}
          backgroundColor="#0A0F14"
          paddingLeft={1}
          paddingRight={1}
          overflow="hidden"
        >
          <text fg={neon(Math.max(usage().ram, usage().disk))}>{ticker()}</text>
        </box>
      ),
    })
    return () => {
      clearInterval(timer)
      clearInterval(slide)
      clearInterval(pulse)
    }
  },
})
