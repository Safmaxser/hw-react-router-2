import { Outlet } from 'react-router';
import { StubProfileInterface } from '..';
import type { ProfileModel } from '../../../models';
import { ProfileContext } from '../../../config/context';

export function Template() {  
  const profileList: ProfileModel[] = [
    {
      id: 1,
      firstname: 'Андрей',
      lastname: 'Петров',
      avatar: '/profile/1.jpg'
    },
    {
      id: 2,
      firstname: 'Анна',
      lastname: 'Сидорова',
      avatar: '/profile/2.jpg'
    },
    {
      id: 3,
      firstname: 'Ольга',
      lastname: 'Андреева',
      avatar: '/profile/3.jpg'
    }
  ];
  const currentProfile = profileList[0].id;
  
  return (
    <ProfileContext.Provider value={{ profileList, currentProfile }}>
      <div className="posts-interface">
        <header className="posts-interface__header">
          <StubProfileInterface />        
        </header>
        <main className="posts-interface__main">
          <Outlet />
        </main>
      </div>
    </ProfileContext.Provider>    
  );
}
