import { useNavigate } from 'react-router';
import * as R from '../../../config/routes';

export function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="posts-interface__not-found">
      <h1>Not Found</h1>
      <button className="btn-classic" onClick={() => navigate(R.HOME_ROUTE)}>
        Перейти на Главную
      </button>
    </div>
  );
}
