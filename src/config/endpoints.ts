export const URL: string  = import.meta.env.VITE_URL;

export const POSTS_URL: string = URL + '/posts';

export const postsUrl: (id: string | undefined) => string = id => {
  if (!id) {
    return POSTS_URL;
  }
  return POSTS_URL + `/${id}`;
};
