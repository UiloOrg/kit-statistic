<script setup lang="ts">
import { UStatistic } from '@uilo/kit-statistic';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">趋势</h3>
      <UStatistic title="周活跃" :value="8420" trend="up" trend-label="较上周上升" />
      <UStatistic
        title="错误率"
        :value="0.42"
        :precision="2"
        suffix="%"
        trend="down"
        trend-label="较上周下降"
      />
      <UStatistic title="平均耗时" :value="128" suffix="ms" trend="flat" trend-label="与上周持平" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义格式化</h3>
      <UStatistic
        title="响应时间"
        :value="0.86"
        :formatter="(value) => `${(value * 1000).toFixed(0)} ms`"
      />
      <UStatistic title="版本" value="v0.2.0" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">插槽</h3>
      <UStatistic :value="42">
        <template #title><span>自定义标题</span></template>
        <template #prefix><span>约</span></template>
        <template #suffix><span>项</span></template>
      </UStatistic>
      <UStatistic title="完全自定义">
        <span class="custom-value">1.2 万</span>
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
