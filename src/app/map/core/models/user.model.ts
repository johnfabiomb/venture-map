// AppUser is not imported anywhere (dead). The live user is Supabase's User plus the signals of UserDataService.
import type { UserRole } from '@map/core/models/enums';

export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
  level: number;
  savedLocations: string[];
  createdAt: Date;
}
