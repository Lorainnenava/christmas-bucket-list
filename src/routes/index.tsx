import { createHashRouter, Navigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { ROUTES } from '../constants';
import { BucketListView } from '../views/bucket-list/BucketListView';
import { HomeView } from '../views/home/HomeView';
import { TrackerView } from '../views/tracker/TrackerView';

export const router = createHashRouter([{ element: <Layout />, children: [
  { path: ROUTES.home, element: <HomeView /> },
  { path: ROUTES.list, element: <BucketListView /> },
  { path: ROUTES.daily, element: <Navigate to={ROUTES.home} replace /> },
  { path: ROUTES.tracker, element: <TrackerView /> },
] }]);
