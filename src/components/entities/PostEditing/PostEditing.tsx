import type { FormEventHandler, ChangeEventHandler, MouseEventHandler } from 'react';
import type { ProfileModel } from '../../../models';

export type PostEditingProps = {
  profile: ProfileModel | undefined,
  valueText: string,
  onSubmit: FormEventHandler<HTMLFormElement>,
  onChangeText: ChangeEventHandler<HTMLTextAreaElement>,
  onClose: MouseEventHandler<HTMLButtonElement>
}

export function PostEditing({ profile, valueText, onSubmit, onChangeText, onClose }: PostEditingProps) {
  return (
    <form className="posts-interface__card" onSubmit={onSubmit}>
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
      </div>      
      <textarea
        className="posts-interface__textarea"
        rows={5}
        placeholder="Введите текст поста"
        value={valueText}
        onChange={onChangeText}
        required
      >
      </textarea> 
      <button className="btn-classic place-end" type="submit">Сохранить</button>
      <button className="btn-close" type="button" onClick={onClose}>✖</button>   
    </form>
  );
}
