import { createHashRouter, Navigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { ROUTES } from '../constants';
import { BucketListView } from '../views/bucket-list/BucketListView';
import { HomeView } from '../views/home/HomeView';
import { CalendarView } from '../views/calendar/CalendarView';
import { CollectionView } from '../views/collection/CollectionView';
import { RecapView, StoriesView } from '../views/stories/StoriesView';
import { seasonOf } from '../utils/date';

export const router = createHashRouter([{ element: <Layout />, children: [
  { path: ROUTES.home, element: <HomeView /> },
  { path: ROUTES.list, element: <BucketListView /> },
  { path: ROUTES.daily, element: <Navigate to={ROUTES.home} replace /> },
  { path: ROUTES.tracker, element: <Navigate to={`${ROUTES.stories}/${seasonOf()}`} replace /> },
  { path: ROUTES.calendar, element: <CalendarView /> },
  { path: ROUTES.collection, element: <CollectionView /> },
  { path: ROUTES.stories, element: <StoriesView /> },
  { path: `${ROUTES.stories}/:year`, element: <RecapView /> },
] }]);
