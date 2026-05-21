import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext';
import * as userService from '../services/userService';
import { getErrorMessage } from '../utils/errorMessages';

export const UserContext = createContext(null);

const DEFAULT_STATS = {
  streak: 0,
  gems: 0,
  level: 1,
  weeklyProgress: [false, false, false, false, false, false, false],
  learningMode: null,
  language: null,
  onboardingComplete: false,
};

export function UserProvider({ children }) {
  const { isAuthenticated, user: authUser } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(DEFAULT_STATS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUserData = useCallback(async () => {
    if (!isAuthenticated) {
      setProfile(null);
      setStats(DEFAULT_STATS);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const [profileData, statsData] = await Promise.all([
        userService.getProfile(),
        userService.getUserStats(),
      ]);
      setProfile(profileData);
      setStats({ ...DEFAULT_STATS, ...statsData });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchUserData();
    } else {
      setProfile(null);
      setStats(DEFAULT_STATS);
    }
  }, [isAuthenticated, authUser, fetchUserData]);

  const updateGems = useCallback((amount) => {
    setStats((prev) => ({ ...prev, gems: Math.max(0, prev.gems + amount) }));
  }, []);

  const updateStreak = useCallback((streak) => {
    setStats((prev) => ({ ...prev, streak }));
  }, []);

  const value = useMemo(
    () => ({
      profile: profile || authUser,
      stats,
      isLoading,
      error,
      fetchUserData,
      updateGems,
      updateStreak,
      setProfile,
      setStats,
    }),
    [profile, authUser, stats, isLoading, error, fetchUserData, updateGems, updateStreak]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
