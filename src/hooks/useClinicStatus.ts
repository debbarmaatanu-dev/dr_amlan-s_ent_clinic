import {useMemo, useState} from 'react';
import {useAppStore} from '@/appStore/appStore';
import {isManuallyClosedOnDate} from '@/utils/clinicControlHelpers';
import {getTodayLocalISO} from '@/utils/calendarDates';

export const useClinicStatus = () => {
  const clinicStatus = useAppStore(state => state.clinicStatus);
  const clinicStatusLoaded = useAppStore(state => state.clinicStatusLoaded);
  const [today] = useState(() => getTodayLocalISO());

  const isClinicClosed = useMemo(
    () => isManuallyClosedOnDate(clinicStatus, today),
    [clinicStatus, today],
  );

  return {
    clinicStatus,
    clinicStatusLoaded,
    isClinicClosed,
  };
};
