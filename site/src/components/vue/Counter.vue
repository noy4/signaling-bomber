<script setup lang="ts">
import { CounterModel } from './counter-model'
import { useModel } from './use-model'

const model = useModel(() => new CounterModel())
</script>

<template>
  <div class="counter">
    <output class="counter__value" aria-live="polite">{{ model.count.value }}</output>
    <p class="counter__doubled">×2 = <strong>{{ model.doubled.value }}</strong></p>
    <button class="counter__btn" type="button" @click="model.increment">＋1</button>
  </div>
</template>
