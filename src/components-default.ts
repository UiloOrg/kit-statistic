import type { Props as UStatisticProps, Slots as UStatisticSlots } from './UStatistic.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UStatistic?: UiloComponentDefault<UStatisticProps, object, UStatisticSlots>;
  }
}
