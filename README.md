<img src="site/src/assets/logos/bomber.svg" alt="Signaling Bomber" width="120" />

# Signaling Bomber Contract

A contract for state models — same shape across frameworks (React, Vue, Svelte).

[Website](https://noy4.github.io/signaling-bomber/)

Each framework defines it the same way: a value, a derived value, an updater,
and `subscribe()`, which starts effects and returns their cleanup. The component
calls it from its own lifecycle (`useEffect`, `onMounted`, `onMount`) and only
renders the model.

## <img src="https://api.iconify.design/logos/react.svg?height=20" alt="" height="20"> React

`counter-model.ts`

```ts
import { computed, effect, signal } from '@preact/signals-react'

export class CounterModel {
  count = signal(0)
  doubled = computed(() => this.count.value * 2)
  increment = () => { this.count.value++ }

  subscribe() {
    return effect(() => {
      console.log('Count:', this.count.value)
    })
  }
}
```

`Counter.tsx`

```tsx
import { CounterModel } from './counter-model'
import { useModel } from './use-model'

export default function Counter() {
  const model = useModel(() => new CounterModel())

  return (
    <div>
      <output>
        {model.count.value} × 2 = {model.doubled.value}
      </output>
      <button onClick={model.increment}>+1</button>
    </div>
  )
}
```

`use-model.ts`

```ts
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
```

`vite.config.ts`

```ts
import babel from '@rolldown/plugin-babel'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [reactSignals()]
})

function reactSignals() {
  return babel({
    plugins: ['module:@preact/signals-react-transform']
  })
}
```

## <img src="https://api.iconify.design/logos/vue.svg?height=20" alt="" height="20"> Vue

`counter-model.ts`

```ts
import { computed, ref, watchEffect } from 'vue'

export class CounterModel {
  count = ref(0)
  doubled = computed(() => this.count.value * 2)
  increment = () => { this.count.value++ }

  subscribe() {
    return watchEffect(() => {
      console.log('Count:', this.count.value)
    })
  }
}
```

`Counter.vue`

```vue
<script setup lang="ts">
import { CounterModel } from './counter-model'
import { useModel } from './use-model'

const model = useModel(() => new CounterModel())
</script>

<template>
  <div>
    <output>
      {{ model.count.value }} × 2 = {{ model.doubled.value }}
    </output>
    <button @click="model.increment">+1</button>
  </div>
</template>
```

`use-model.ts`

```ts
import { onMounted, onUnmounted } from 'vue'

export interface Subscribable {
  subscribe(): (() => void) | void
}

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
```

## <img src="https://api.iconify.design/logos/svelte-icon.svg?height=20" alt="" height="20"> Svelte

`counter-model.ts`

```ts
import { computed, effect, signal } from './signals.svelte'

export class CounterModel {
  count = signal(0)
  doubled = computed(() => this.count.value * 2)
  increment = () => { this.count.value++ }

  subscribe() {
    return effect(() => {
      console.log('Count:', this.count.value)
    })
  }
}
```

`Counter.svelte`

```svelte
<script lang="ts">
  import { onMount } from 'svelte'
  import { CounterModel } from './counter-model'

  const model = new CounterModel()

  onMount(() => model.subscribe())
</script>

<div>
  <output>
    {model.count.value} × 2 = {model.doubled.value}
  </output>
  <button onclick={model.increment}>+1</button>
</div>
```

`signals.svelte.ts`

```ts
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
```

## Setup notes

- **React** — `@preact/signals-react-transform` runs through
  `@rolldown/plugin-babel` (Vite 8 is on Rolldown), so reading `model.count.value`
  subscribes the component without calling `useSignals()`.
- **Vue** — `useModel` subscribes in `onMounted` and disposes in `onUnmounted`,
  since Vue has no per-component effect phase.
- **Svelte** — `signals.svelte.ts` wraps `$state`, `$derived`, and `$effect.root`
  into the same `signal` / `computed` / `effect` API the other models use.

## Related

- [Preact > Signals for React](https://github.com/preactjs/signals/blob/main/packages/react/README.md)
- [Svelte > Store contract](https://svelte.dev/docs/svelte/stores#Store-contract)
