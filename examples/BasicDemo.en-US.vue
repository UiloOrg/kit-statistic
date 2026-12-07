<script setup lang="ts">
import { UStatistic } from '@uilo/kit-statistic';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic value</h3>
      <UStatistic title="Total downloads" :value="1284567" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Precision and affixes</h3>
      <UStatistic title="Storage used" :value="72.568" :precision="2" suffix="GB" />
      <UStatistic title="Revenue this month" :value="98600" prefix="¥" :precision="0" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom separators</h3>
      <UStatistic
        title="European format"
        :value="1234567.89"
        :precision="2"
        group-separator="."
        decimal-separator=","
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  flex: 1 1 var(--uilo-size-220);
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
