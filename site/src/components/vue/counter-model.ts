import { computed, ref, watchEffect } from 'vue'

export class CounterModel {
  count = ref(0)
  doubled = computed(() => this.count.value * 2)
  increment = () => { this.count.value++ }

  subscribe() {
    return watchEffect(() => {
      document.title = `Count: ${this.count.value}`
    })
  }
}
