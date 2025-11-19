import { useState, useEffect, useContext } from 'react';
import type { FormEventHandler, ChangeEventHandler, MouseEventHandler } from 'react';
import { useNavigate } from 'react-router';
import { ProfileContext } from '../../../config/context';
import * as R from '../../../config/routes';
import * as E from '../../../config/endpoints';

type NewPostDraftType = {
  content: string
}

export function NewPost() {
  const { profileList, currentProfile } = useContext(ProfileContext);
  const [valueText, setValueText] = useState<string>('');
  const navigate = useNavigate();

  useEffect(() => {
    const newPostDraftStr = sessionStorage.getItem('newPostDraft');
    if (newPostDraftStr) {
      try {
        const newPostDraft: NewPostDraftType = JSON.parse(newPostDraftStr);
        if (newPostDraft?.content) {
          setValueText(newPostDraft.content);   
        } 
      } catch (error) {
        console.error('Ошибка разбора JSON:', error);
      }    
    }  
  }, []);

  const myProfile = profileList.find(item => item.id === currentProfile); 

  const newPostRequest: () => void = async () => {
    try {
      const response = await fetch(E.POSTS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          profileId: myProfile?.id,
          content: valueText,
        })
      });
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      setValueText('');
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
    newPostRequest();  
  }

  const handleChange: ChangeEventHandler<HTMLTextAreaElement> = (event) => {
    setValueText(event.target.value);
  }    

  const handleClose: MouseEventHandler<HTMLButtonElement> = () => {
    sessionStorage.setItem('newPostDraft', JSON.stringify({ content: valueText }));
    navigate(R.HOME_ROUTE);
  }

  return (
    <form className="posts-interface__card" onSubmit={handleSubmit}>
      {myProfile &&        
        <>
          <div className="posts-interface__row">
            <div className="posts-interface__col">
              <img className="posts-interface__avatar" src={myProfile.avatar} alt="Profile avatar" />
              <h3 className="posts-interface__name">
                {`${myProfile.firstname} ${myProfile.lastname}`}
              </h3>
            </div>       
          </div>      
          <textarea
            className="posts-interface__textarea"
            rows={5}
            placeholder="Введите текст поста"
            value={valueText}
            onChange={handleChange}
            required
          >
          </textarea> 
          <button className="btn-classic place-end" type="submit">Опубликовать</button>
        </>        
      }   
      <button className="btn-close" type="button" onClick={handleClose}>✖</button>   
    </form>
  );
}
