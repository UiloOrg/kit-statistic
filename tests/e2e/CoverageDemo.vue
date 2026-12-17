<script setup lang="ts">
import { UStatistic } from '@uilo/kit-statistic';
</script>

<template>
  <section id="coverage-statistic">
    <UStatistic id="coverage-statistic-undefined" title="无值" />
    <UStatistic id="coverage-statistic-empty" title="空值" value="" />
  </section>
</template>
