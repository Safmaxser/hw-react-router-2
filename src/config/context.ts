import { createContext } from 'react';
import type { ProfileModel } from '../models';

export type ProfileContextType = {
  profileList: ProfileModel[],
  currentProfile: number | null
}

export const ProfileContext = createContext<ProfileContextType>({
  profileList: [],
  currentProfile: null
})
