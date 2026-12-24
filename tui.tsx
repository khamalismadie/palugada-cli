import { execFileSync } from "node:child_process"
import { freemem, totalmem } from "node:os"
import { createSignal } from "solid-js"
import { Plugin } from "@opencode/plugin/tui"

const GIB = 1024 ** 3
const fmt = (bytes: number) => `${(bytes / GIB).toFixed(1)}G`

function disk(dir: string) {
  try {
    const line = execFileSync("df", ["-Pk", dir], { encoding: "utf8" }).trim().split("\n")[1]
    const [, , used, avail] = line.split(/\s+/)
    return `${fmt(Number(used) * 1024)}/${fmt((Number(used) + Number(avail)) * 1024)}`
  } catch {
    return "?"
  }
}

function status(dir: string) {
  return `RAM ${fmt(totalmem() - freemem())}/${fmt(totalmem())} · DISK ${disk(dir)}`
}

export default Plugin.define({
  id: "ram-disk-status",
  setup(context) {
    const dir = context.location?.directory ?? process.cwd()
    const [text, setText] = createSignal(status(dir))
    const timer = setInterval(() => setText(status(dir)), 5000)
    const stop = context.ui.slot({
      append: "home.footer.status",
      render: () => <text fg={context.theme.text.base}>{text()}</text>,
    })
    return () => {
      clearInterval(timer)
      stop?.()
    }
  },
})
