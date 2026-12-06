import { onMounted, onUnmounted } from 'vue'

export interface Subscribable {
  subscribe(): (() => void) | void
}

// Vue has no per-component "effect" phase like React's useEffect, and
// watchEffect would touch document during SSR. So the subscription starts on
// mount, and the stop function is registered on unmount from setup.
export function useModel<T extends object>(create: () => T): T {
  const model = create()
  let dispose: (() => void) | void

  onMounted(() => {
    const stop = (model as Partial<Subscribable>).subscribe?.()
    dispose = typeof stop === 'function' ? stop : undefined
  })

  onUnmounted(() => {
    if (typeof dispose === 'function') dispose()
  })

  return model
}
