export function delay<T>(value: T, ms = 500): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms))
}

export function randomTxSignature(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz123456789'
  let out = ''
  for (let i = 0; i < 64; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return out
}
