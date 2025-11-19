import { createBrowserRouter, type RouteObject } from 'react-router';
import { Template } from './components/layout';
import { Home, NewPost, Post, NotFound } from './components/pages';
import * as R from './config/routes';

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Template />,
    children: [
      {
        path: R.HOME_ROUTE,
        index: true,
        element: <Home />
      },
      {
        path: R.POST_NEW_ROUTE,
        element: <NewPost />
      },
      {
        path: R.POST_ID_ROUTE,
        element: <Post />
      },
      {
        path: R.NOT_FOUND_ROUTE,
        element: <NotFound />
      }
    ]
  }
];

export const router = createBrowserRouter(routes);
