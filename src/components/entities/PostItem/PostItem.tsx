import { useContext } from 'react';
import { useNavigate } from 'react-router';
import dayjs from '../../../config/dayjs';
import { ProfileContext } from '../../../config/context';
import type { PostModel } from '../../../models';
import * as R from '../../../config/routes';

export type PostItemProps = {
  post: PostModel
}

export function PostItem({ post }: PostItemProps) {  
  const { profileList } = useContext(ProfileContext);
  const navigate = useNavigate();

  const postProfile = profileList.find(item => item.id === post.profileId); 
  
  return (
    <article className="posts-interface__card cursor-pointer" onClick={() => {navigate(R.postsRoute(post.id))}}>
      <div className="posts-interface__row">
        <div className="posts-interface__col">
          {postProfile &&
            <>
              <img className="posts-interface__avatar" src={postProfile.avatar} alt="Avatar" />
              <h3 className="posts-interface__name">
                {`${postProfile.firstname} ${postProfile.lastname}`}
              </h3>
            </>
          }          
        </div> 
        <div className="posts-interface__col col-right">
          <div className="posts-interface__created">
            <span className="highlighted">Опубликован: </span>{dayjs().to(dayjs(post.created))}
          </div>
        </div>             
      </div>            
      <p className="posts-interface__content">
        {post.content}
      </p>
    </article>
  );
}
