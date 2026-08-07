export interface LearnerProfile {
  id: string;
  user_id: string;
  full_name: string;
  age_group: string | null;
  avatar_key: string | null;
  native_language_id: string | null;
  target_language_id: string | null;
  current_level_id: string | null;
  proficiency_score: number;
  onboarding_completed: boolean;
  onboarding_step: number;
  interaction_mode: string | null;
  learning_goals: string | null;
}

export interface User {
  id: string;
  email: string;
  role: string;
  is_active: boolean;
  profile: LearnerProfile | null;
}

export class JourneyDecisionService {
  /**
   * Evaluates the user's progress and profile state to determine the target path.
   * Every branch must end with a Redirect (/profile-setup, /assessment, /login) or Dashboard (/dashboard).
   */
  static getJourneyRoute(user: User | null): string {
    if (!user) {
      return '/login';
    }

    const profile = user.profile;
    if (!profile) {
      // Create profile fallback
      return '/profile-setup?step=1';
    }

    // 1. Native language selected?
    if (!profile.native_language_id) {
      return '/profile-setup?step=2';
    }

    // 2. Target language selected?
    if (!profile.target_language_id) {
      return '/profile-setup?step=3';
    }

    // 3. Onboarding completed?
    if (!profile.onboarding_completed) {
      const step = profile.onboarding_step || 1;
      return `/profile-setup?step=${step}`;
    }

    // 4. Assessment details check (level assigned / learning path exists)
    if (!profile.current_level_id && !profile.onboarding_completed) {
      return '/assessment';
    }

    // 5. All complete -> dashboard
    return '/dashboard';
  }
}
