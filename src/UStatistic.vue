<script lang="ts">
/** 趋势方向。
 * @en Trend direction. */
export type StatisticTrend = 'up' | 'down' | 'flat';

/** 统计数值属性。
 * @en Statistic props. */
export interface Props {
  /** 指标名称。
   * @en Metric title. */
  title?: string;
  /** 数值；非数字文本原样展示。
   * @en Value; non-numeric text is rendered as-is. */
  value?: number | string;
  /** 固定小数位；负数表示不固定。
   * @default -1
   * @en Fixed decimal places; a negative number leaves it unformatted.
   */
  precision?: number;
  /** 前缀。
   * @en Prefix. */
  prefix?: string;
  /** 后缀。
   * @en Suffix. */
  suffix?: string;
  /**
   * 千分位分隔符。
   * @default ','
   * @en Thousands separator.
   */
  groupSeparator?: string;
  /**
   * 小数分隔符。
   * @default '.'
   * @en Decimal separator.
   */
  decimalSeparator?: string;
  /** 自定义数值格式化，优先于内置格式化。
   * @en Custom value formatter; takes precedence over the built-in formatting. */
  formatter?: (value: number) => string;
  /** 趋势方向。
   * @en Trend direction. */
  trend?: StatisticTrend;
  /** 趋势的无障碍文案。
   * @en Accessible label for the trend. */
  trendLabel?: string;
}

/** 统计数值插槽。
 * @en Statistic slots. */
export interface Slots {
  /** 自定义数值内容，优先于格式化结果。
   * @en Custom value content; takes precedence over the formatted value. */
  default: () => unknown;
  /** 自定义标题。
   * @en Custom title. */
  title: () => unknown;
  /** 自定义前缀。
   * @en Custom prefix. */
  prefix: () => unknown;
  /** 自定义后缀。
   * @en Custom suffix. */
  suffix: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  title: '',
  value: undefined,
  precision: -1,
  prefix: '',
  suffix: '',
  groupSeparator: ',',
  decimalSeparator: '.',
  trend: undefined,
  trendLabel: '',
});
const props = useComponentProps('UStatistic', rawProps);
defineSlots<Slots>();

const numeric = computed(() => {
  if (typeof props.value === 'number') return props.value;
  if (typeof props.value === 'string' && props.value.trim() !== '') return Number(props.value);
  return Number.NaN;
});

const formatted = computed(() => {
  if (props.formatter && Number.isFinite(numeric.value)) return props.formatter(numeric.value);
  if (!Number.isFinite(numeric.value)) return String(props.value ?? '');
  const fixed =
    props.precision >= 0 ? numeric.value.toFixed(props.precision) : String(numeric.value);
  const [integer = '', fraction] = fixed.split('.');
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, props.groupSeparator);
  return fraction ? `${grouped}${props.decimalSeparator}${fraction}` : grouped;
});
</script>

<template>
  <div class="u-statistic">
    <div v-if="title || $slots.title" class="u-statistic__title">
      <slot name="title">{{ title }}</slot>
    </div>
    <div class="u-statistic__row">
      <span v-if="prefix || $slots.prefix" class="u-statistic__affix">
        <slot name="prefix">{{ prefix }}</slot>
      </span>
      <span class="u-statistic__value"
        ><slot>{{ formatted }}</slot></span
      >
      <span v-if="suffix || $slots.suffix" class="u-statistic__affix">
        <slot name="suffix">{{ suffix }}</slot>
      </span>
      <span
        v-if="trend"
        class="u-statistic__trend"
        :class="`u-statistic__trend--${trend}`"
        :role="trendLabel ? 'img' : undefined"
        :aria-label="trendLabel || undefined"
      >
        <svg
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path
            v-if="trend === 'up'"
            d="M2 8.5 6 4l4 4.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            v-else-if="trend === 'down'"
            d="M2 3.5 6 8l4-4.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path v-else d="M2 6h8" stroke-linecap="round" />
        </svg>
      </span>
    </div>
  </div>
</template>

<style scoped>
.u-statistic {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  font-family: var(--uilo-font-sans);
}

.u-statistic__title {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.u-statistic__row {
  display: flex;
  align-items: baseline;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.u-statistic__value {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-variant-numeric: tabular-nums;
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
  overflow-wrap: anywhere;
}

.u-statistic__affix {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.u-statistic__trend {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
  color: var(--uilo-color-text-muted);
}

.u-statistic__trend--up {
  color: var(--uilo-color-state-success);
}

.u-statistic__trend--down {
  color: var(--uilo-color-state-danger);
}

.u-statistic__trend svg {
  width: var(--uilo-size-12);
  height: var(--uilo-size-12);
}
</style>
