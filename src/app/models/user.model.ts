export type UserRole = 'admin' | 'user' | 'moderator';

export interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  birthdate: string;
  role: UserRole;
  profilePicture: string;
}
