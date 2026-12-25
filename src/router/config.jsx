import NotFound from '../pages/NotFound';
import Portfolio from '../pages/portfolio/page';

const routes = [
  {
    path: '/',
    element: <Portfolio />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;
