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
