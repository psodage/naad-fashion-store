import { useLocation } from 'react-router-dom';
import usePageMeta from '../../hooks/usePageMeta';
import { getRouteMeta } from '../../config/pageMeta';

function RouteMeta() {
  const { pathname } = useLocation();
  const meta = getRouteMeta(pathname);

  usePageMeta(meta);

  return null;
}

export default RouteMeta;
