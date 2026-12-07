<script setup lang="ts">
import { UStatistic } from '@uilo/kit-statistic';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础数值</h3>
      <UStatistic title="总下载量" :value="1284567" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">精度与前后缀</h3>
      <UStatistic title="存储占用" :value="72.568" :precision="2" suffix="GB" />
      <UStatistic title="本月收入" :value="98600" prefix="¥" :precision="0" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义分隔符</h3>
      <UStatistic
        title="欧洲格式"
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
