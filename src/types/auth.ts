export type AcademicYear = '1st' | '2nd' | '3rd' | '4th';

export type DailyGoalMinutes = 5 | 10 | 15 | 20;

export interface UserProfile {
  id: string;
  email: string;
  academicYear?: AcademicYear;
  dailyGoalMinutes?: DailyGoalMinutes;
  isOnboarded: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthSessionState {
  user: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}
