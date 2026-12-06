class Signal<T> {
  #s: T
  constructor(v: T) { this.#s = $state(v) }
  get value(): T { return this.#s }
  set value(v: T) { this.#s = v }
}

class Computed<T> {
  #d: T
  constructor(fn: () => T) { this.#d = $derived(fn()) }
  get value(): T { return this.#d }
}

export function signal<T>(v: T) { return new Signal<T>(v) }
export function computed<T>(fn: () => T) { return new Computed<T>(fn) }

export function effect(fn: () => void) {
  return $effect.root(() => { $effect(fn) })
}
