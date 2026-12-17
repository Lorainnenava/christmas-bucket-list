import { SeasonCalendar } from '../../components/common/SeasonCalendar';
import { Paper, StorageError } from '../../components/ui';
import { useSeason } from '../../hooks/useSeason';
import { useToday } from '../../hooks/useToday';

export function CalendarView() {
  const { year, season, error } = useSeason();
  const today = useToday();
  if (error) return <StorageError />;
  return <Paper className="!px-2 sm:!px-6"><SeasonCalendar season={season} year={year} today={today} /></Paper>;
}
