import { useHolidayDecorSetting } from './useHolidayDecorSetting.js';
import { useHolidaySeason } from './useHolidaySeason.js';

// True while the Christmas decorations should show: Dec 1 – Jan 6 (Asia/Manila)
// and the admin switch is on.
export function useHolidayOn() {
  return useHolidaySeason(useHolidayDecorSetting());
}
