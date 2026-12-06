# Signaling Bomber Contract

## React

```tsx
// counter
import { computed, effect, signal } from '@preact/signals-react'

class CounterModel {
  count = signal(initial)
  doubled = computed(() => this.count.value * 2)
  increment = () => { this.count.value++ }

  subscribe() {
    return effect(() => {
      document.title = `Count: ${this.count.value}`
    })
  }
}

function Counter() {
  const model = useModel(() => new CounterModel())

  return (
    <button onClick={model.increment}>
      {model.count.value} / {model.doubled.value}
    </button>
  )
}

// useModel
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

// vite.config.ts

import babel from '@rolldown/plugin-babel';
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    reactSignals(),
  ],
})

function reactSignals() {
  return babel({
    plugins: ['module:@preact/signals-react-transform'],
  })
}
```

## Vue

```vue
<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { useModel } from './useModel'

class CounterModel {
  count = ref(0)
  doubled = computed(() => this.count.value * 2)
  increment = () => { this.count.value++ }

  subscribe() {
    return watchEffect(() => {
      document.title = `Count: ${this.count.value}`
    })
  }
}

const model = useModel(() => new CounterModel())
</script>

<template>
  <button @click="model.increment">
    {{ model.count.value }} / {{ model.doubled.value }}
  </button>
</template>
```

## Svelte

```js
// counter.js
import { computed, effect, signal } from './signals.svelte.js'

export class CounterModel {
  count = signal(0)
  doubled = computed(() => this.count.value * 2)
  increment = () => { this.count.value++ }

  subscribe() {
    return effect(() => {
      document.title = `Count: ${this.count.value}`
    })
  }
}
```

```svelte
<script>
  import { onMount } from 'svelte'
  import { CounterModel } from './counter.js'
  const model = new CounterModel()
  onMount(() => model.subscribe())
</script>
<button onclick={model.increment}>
  {model.count.value} / {model.doubled.value}
</button>
```

```js
// signals.svelte.js
class Signal {
  #s
  constructor(v) { this.#s = $state(v) }
  get value() { return this.#s }
  set value(v) { this.#s = v }
}
export function signal(v) { return new Signal(v) }

class Computed {
  #d
  constructor(fn) { this.#d = $derived(fn()) }
  get value() { return this.#d }
}
export function computed(fn) { return new Computed(fn) }

export function effect(fn) {
  return $effect.root(() => { $effect(fn) })
}
```
