import { useContext } from 'react';
import { ProfileContext } from '../../../config/context';

export function StubProfileInterface() {
  const { profileList, currentProfile } = useContext(ProfileContext);
  const myProfile = profileList.find(item => item.id === currentProfile); 

  return (
    <>
      {myProfile &&
        <div className="posts-interface__profile">
          <h3 className="posts-interface__greeting">
            {`Привет, ${myProfile.firstname}`}
          </h3>
          <img className="posts-interface__avatar" src={myProfile.avatar} alt="Profile avatar" />
          <button className="btn-profile" type="button">Выйти</button>
        </div>
      }
    </>    
  );
}
