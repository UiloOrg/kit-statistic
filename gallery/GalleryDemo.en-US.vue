<script setup lang="ts">
import { UStatistic } from '@uilo/kit-statistic';
</script>

<template>
  <div class="gallery-demo">
    <UStatistic title="Total downloads" :value="12845" trend="up" trend-label="Up" />
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  width: 180px;
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-sm);
}
</style>
