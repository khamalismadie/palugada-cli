import { execFile } from "node:child_process"
import { freemem, totalmem } from "node:os"
import { createSignal } from "solid-js"
import { Plugin } from "@opencode/plugin/tui"

const pct = (used: number, total: number) => (total > 0 ? `${Math.round((used / total) * 100)}%` : "?")

function disk(dir: string, done: (value: string) => void) {
  execFile("df", ["-Pk", dir], { encoding: "utf8" }, (err, stdout) => {
    if (err) return done("?")
    const [, , used, avail] = stdout.trim().split("\n")[1]?.split(/\s+/) ?? []
    done(pct(Number(used), Number(used) + Number(avail)))
  })
}

export default Plugin.define({
  id: "ram-disk-status",
  setup(context) {
    const dir = context.location?.current?.directory ?? process.cwd()
    const [diskText, setDiskText] = createSignal("?")
    const [text, setText] = createSignal("")
    const render = () => setText(`RAM ${pct(totalmem() - freemem(), totalmem())} · DISK ${diskText()}`)
    let pending = false
    const refresh = () => {
      render()
      if (pending) return
      pending = true
      disk(dir, (value) => {
        pending = false
        setDiskText(value)
        render()
      })
    }
    refresh()
    const timer = setInterval(refresh, 5000)
    timer.unref?.()
    context.ui.slot({
      append: "home.footer.status",
      render: () => <text fg={context.theme.text.base}>{text()}</text>,
    })
    return () => clearInterval(timer)
  },
})
