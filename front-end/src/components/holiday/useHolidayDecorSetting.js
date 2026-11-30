import { useEffect, useState } from "react";
import { getSystemStatus } from "../../services/api";

// The on/off switch for everyone, from the public GET /api/system/status
// (holidayDecor), so the sign-in pages can use it before anyone logs in.
// Fetched once per page load and shared. Starts "off" so a switched-off season
// never flashes.
let settingPromise = null;

export function refreshHolidayDecorSetting(enabled) {
  settingPromise = Promise.resolve(enabled);
}

export function useHolidayDecorSetting() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    let alive = true;
    if (!settingPromise) {
      settingPromise = getSystemStatus()
        .then(({ data }) => data?.holidayDecor !== false)
        .catch(() => true);
    }
    settingPromise.then((value) => {
      if (alive) setEnabled(value);
    });
    return () => {
      alive = false;
    };
  }, []);

  return enabled;
}
