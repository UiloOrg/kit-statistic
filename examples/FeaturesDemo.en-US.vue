<script setup lang="ts">
import { UStatistic } from '@uilo/kit-statistic';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Trend</h3>
      <UStatistic title="Weekly active" :value="8420" trend="up" trend-label="Up from last week" />
      <UStatistic
        title="Error rate"
        :value="0.42"
        :precision="2"
        suffix="%"
        trend="down"
        trend-label="Down from last week"
      />
      <UStatistic
        title="Average latency"
        :value="128"
        suffix="ms"
        trend="flat"
        trend-label="Unchanged from last week"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom formatting</h3>
      <UStatistic
        title="Response time"
        :value="0.86"
        :formatter="(value) => `${(value * 1000).toFixed(0)} ms`"
      />
      <UStatistic title="Version" value="v0.2.0" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Slots</h3>
      <UStatistic :value="42">
        <template #title><span>Custom title</span></template>
        <template #prefix><span>About</span></template>
        <template #suffix><span>items</span></template>
      </UStatistic>
      <UStatistic title="Fully custom">
        <span class="custom-value">12K</span>
      </UStatistic>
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

.custom-value {
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
}
</style>
