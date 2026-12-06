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
