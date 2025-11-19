export const HOME_ROUTE: string = '/';

export const POSTS_ROUTE: string = '/posts';

export const POST_NEW_ROUTE: string = POSTS_ROUTE + '/new';

export const POST_ID_ROUTE = POSTS_ROUTE + '/:id';

export const postsRoute: (id: number ) => string = id => POSTS_ROUTE + `/${id}`;

export const NOT_FOUND_ROUTE: string = '*';
