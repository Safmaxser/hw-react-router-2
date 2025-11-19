import { useNavigate } from 'react-router';
import { useJsonFetch } from '../../../hooks';
import type { PostModel } from '../../../models';
import { PostItem } from '../../entities';
import * as R from '../../../config/routes';
import * as E from '../../../config/endpoints';

export function Home() {
  const [posts] = useJsonFetch<PostModel[]>(E.POSTS_URL);
  const navigate = useNavigate();

  let reversedPosts = undefined;
  if (posts) {
    reversedPosts = [...posts].reverse(); 
  }  

  return (
    <>
      <div className="posts-interface__menu">
        <button className="btn-classic" onClick={() => navigate(R.POST_NEW_ROUTE)}>
          Создать пост
        </button>
      </div>
      <div className="posts-interface__list">
        {reversedPosts?.map(post => (
          <PostItem key={post.id} post={post}/>
        ))} 
      </div>  
    </>    
  );
}
