import { CardAlbum } from '../../components/common/CardAlbum';
import { Paper, StorageError, Title } from '../../components/ui';
import { useSeason } from '../../hooks/useSeason';
import { useToday } from '../../hooks/useToday';

export function CollectionView() {
  const { season, error } = useSeason();
  const today = useToday();
  if (error) return <StorageError />;
  return <Paper><Title>Colección</Title><CardAlbum season={season} today={today} /></Paper>;
}
