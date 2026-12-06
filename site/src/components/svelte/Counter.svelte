<script lang="ts">
  import { onMount } from 'svelte'
  import { CounterModel } from './counter-model'

  const model = new CounterModel()

  onMount(() => model.subscribe())
</script>

<div class="counter">
  <output class="counter__value" aria-live="polite">{model.count.value}</output>
  <p class="counter__doubled">×2 = <strong>{model.doubled.value}</strong></p>
  <button class="counter__btn" type="button" onclick={model.increment}>＋1</button>
</div>
