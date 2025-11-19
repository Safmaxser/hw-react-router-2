import type { MouseEventHandler } from 'react';
import type { PostModel, ProfileModel } from '../../../models';
import dayjs from '../../../config/dayjs';

export type PostDetailsProps = {
  post: PostModel | undefined,
  profile: ProfileModel | undefined,
  onEditing: MouseEventHandler<HTMLButtonElement>,
  onDelete: MouseEventHandler<HTMLButtonElement>,
  onClose: MouseEventHandler<HTMLButtonElement>
}

export function PostDetails({ post, profile, onEditing, onDelete, onClose }: PostDetailsProps) {
  return (
    <div className="posts-interface__card">
      {post &&
        <>
          <div className="posts-interface__row">
            <div className="posts-interface__col">
              {profile &&
                <>
                  <img className="posts-interface__avatar" src={profile.avatar} alt="Avatar" />
                  <h3 className="posts-interface__name">
                    {`${profile.firstname} ${profile.lastname}`}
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
            {post?.content}
          </p>
          <div className="posts-interface__row">
            <button className="btn-classic" type="button" onClick={onEditing}>Редактировать</button>
            <button className="btn-classic" type="button" onClick={onDelete}>Удалить</button>        
          </div>
        </>
      }
      <button className="btn-close" type="button" onClick={onClose}>✖</button>   
    </div>
  );
}
