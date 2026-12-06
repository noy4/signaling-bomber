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
