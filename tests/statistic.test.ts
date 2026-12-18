import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

import { UStatistic } from '../src';

describe('UStatistic', () => {
  it('按千分位格式化整数', () => {
    const wrapper = mount(UStatistic, { props: { value: 1234567 } });
    expect(wrapper.find('.u-statistic__value').text()).toBe('1,234,567');
  });

  it('支持固定精度与自定义分隔符', () => {
    expect(mount(UStatistic, { props: { value: 72.568, precision: 2 } }).text()).toBe('72.57');
    expect(
      mount(UStatistic, {
        props: { value: 1234567.89, precision: 2, groupSeparator: '.', decimalSeparator: ',' },
      }).text(),
    ).toBe('1.234.567,89');
  });

  it('渲染前后缀与标题', () => {
    const wrapper = mount(UStatistic, {
      props: { title: '存储', value: 72.5, precision: 1, prefix: '约', suffix: 'GB' },
    });
    expect(wrapper.find('.u-statistic__title').text()).toBe('存储');
    expect(wrapper.text()).toContain('约');
    expect(wrapper.text()).toContain('GB');
  });

  it('自定义格式化优先于内置格式化', () => {
    const wrapper = mount(UStatistic, {
      props: { value: 0.86, formatter: (value: number) => `${(value * 1000).toFixed(0)} ms` },
    });
    expect(wrapper.text()).toBe('860 ms');
  });

  it('非数字文本原样展示', () => {
    expect(mount(UStatistic, { props: { value: 'v0.2.0' } }).text()).toBe('v0.2.0');
  });

  it('未提供数值时不渲染 NaN', () => {
    const wrapper = mount(UStatistic);
    expect(wrapper.find('.u-statistic__value').text()).toBe('');
  });

  it('趋势提供方向类名与无障碍名称', () => {
    const wrapper = mount(UStatistic, {
      props: { value: 10, trend: 'up', trendLabel: '较上周上升' },
    });
    const trend = wrapper.find('.u-statistic__trend');
    expect(trend.classes()).toContain('u-statistic__trend--up');
    expect(trend.attributes('role')).toBe('img');
    expect(trend.attributes('aria-label')).toBe('较上周上升');
  });

  it('插槽覆盖标题、前后缀与数值', () => {
    const wrapper = mount(UStatistic, {
      props: { value: 42 },
      slots: {
        title: () => h('span', { 'data-test': 'title' }, '自定义标题'),
        prefix: () => h('span', { 'data-test': 'prefix' }, '约'),
        suffix: () => h('span', { 'data-test': 'suffix' }, '项'),
        default: () => h('span', { 'data-test': 'value' }, '1.2 万'),
      },
    });
    expect(wrapper.find('[data-test="title"]').text()).toBe('自定义标题');
    expect(wrapper.find('[data-test="prefix"]').text()).toBe('约');
    expect(wrapper.find('[data-test="suffix"]').text()).toBe('项');
    expect(wrapper.find('[data-test="value"]').text()).toBe('1.2 万');
  });
});
