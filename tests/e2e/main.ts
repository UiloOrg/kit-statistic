import { createApp } from 'vue';

import Demo from '../../examples/FeaturesDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

createApp(Demo).mount('#app');

if (new URLSearchParams(window.location.search).has('coverage')) {
  const coverage = document.createElement('div');
  coverage.id = 'coverage';
  document.body.appendChild(coverage);
  createApp(CoverageDemo).mount(coverage);
}
