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
