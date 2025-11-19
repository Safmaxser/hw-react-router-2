import { useState, useContext } from 'react';
import type { FormEventHandler, ChangeEventHandler, MouseEventHandler } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ProfileContext } from '../../../config/context';
import { useJsonFetch } from '../../../hooks';
import type { PostModel } from '../../../models';
import { PostDetails, PostEditing } from '../../entities';
import * as R from '../../../config/routes';
import * as E from '../../../config/endpoints';

export function Post() {  
  const [isEditing, setIsEditing] = useState<boolean>(false); 
  const [valueText, setValueText] = useState<string>('');
  const navigate = useNavigate();
  const { id } = useParams();
  const [data] = useJsonFetch<{post: PostModel}>(E.postsUrl(id), [isEditing]);   
  const { profileList } = useContext(ProfileContext);
  const profile = profileList.find(item => item.id === data?.post?.profileId); 

  const changePostRequest: () => void = async () => {
    try {
      const response = await fetch(E.postsUrl(id), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: valueText
        })
      });
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      setValueText('');
      setIsEditing(false);
    } catch (error) {  
      console.error('Ошибка при выполнении запроса:', error);   
    }
  };

  const deletePostRequest: () => void = async () => {
    try {
      const response = await fetch(E.postsUrl(id), {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      navigate(R.HOME_ROUTE);
    } catch (error) {  
      console.error('Ошибка при выполнении запроса:', error);   
    }
  };

  const handleSubmit: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    if (valueText.length <= 0) { 
      console.error('Ошибка! Введите текст поста!');     
      return
    }
    changePostRequest();  
  }

  const handleChange: ChangeEventHandler<HTMLTextAreaElement> = (event) => {
    setValueText(event.target.value);
  }    

  const handleEditing: MouseEventHandler<HTMLButtonElement> = () => {
    setIsEditing(true);
    if (data) {
      setValueText(data?.post.content);
    }    
  }

  const handleDelete: MouseEventHandler<HTMLButtonElement> = () => {
    deletePostRequest();
  }

  const handleCloseDetails: MouseEventHandler<HTMLButtonElement> = () => {
    navigate(R.HOME_ROUTE);
  }

  const handleCloseEditing: MouseEventHandler<HTMLButtonElement> = () => {
    setIsEditing(false);
  }

  return (
    <>
      {isEditing ? (
        <PostEditing
          profile={profile}
          onChangeText={handleChange}
          onSubmit={handleSubmit}
          valueText={valueText}
          onClose={handleCloseEditing}
        />
      ) : (
        <PostDetails
          post={data?.post}
          profile={profile}
          onEditing={handleEditing}
          onDelete={handleDelete}
          onClose={handleCloseDetails}
        />
      )}     
    </>
  );
}
