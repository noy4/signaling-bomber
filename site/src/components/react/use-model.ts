import { useEffect, useState } from 'react'

export interface Subscribable {
  subscribe(): (() => void) | void
}

export function useModel<T extends object>(create: () => T): T {
  const [model] = useState(create)
  useEffect(() => {
    const dispose = (model as Partial<Subscribable>).subscribe?.()
    return typeof dispose === 'function' ? dispose : undefined
  }, [model])
  return model
}
