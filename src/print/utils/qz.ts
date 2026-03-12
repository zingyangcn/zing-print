import qz from 'qz-tray'

let connected = false
let configured = false

function configureQZ() {
  if (configured) return
  try {
    qz.api.setPromiseType((resolver: any) => new Promise(resolver))
  } catch {}
  configured = true
}

export async function connectQZ() {
  if (connected && qz.websocket.isActive()) return
  configureQZ()
  try {
    await qz.websocket.connect({ host: 'localhost', usingSecure: true, port: { secure: [8182] } })
  } catch (eSecure8182) {
    try {
      await qz.websocket.connect({ host: 'localhost', usingSecure: false, port: { insecure: [8182] } })
    } catch (eInsecure8182) {
      try {
        await qz.websocket.connect({ host: 'localhost', usingSecure: false })
      } catch (err) {
        connected = false
        throw err
      }
    }
  }
  connected = true
}

export async function listPrinters(): Promise<string[]> {
  await connectQZ()
  const result = await qz.printers.find()
  if (Array.isArray(result)) return result
  if (typeof result === 'string' && result) return [result]
  return []
}

export async function printHTML(html: string, printer?: string) {
  await connectQZ()
  const p = printer || (await qz.printers.getDefault())
  const cfg = qz.configs.create(p)
  return qz.print(cfg, [{ type: 'html', format: 'plain', data: html }])
}

export function detectDriver() {
  const active = qz?.websocket?.isActive?.() === true
  if (active) return true
  const url = 'https://qz.io/download/'
  window.open(url, '_blank')
  return false
}
