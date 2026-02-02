import { User } from './models/user.model';

export const USERS: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@example.com',
    phone: '+1 555-0100',
    birthdate: '1990-01-15',
    role: 'admin',
    profilePicture: 'https://api.dicebear.com/9.x/avataaars/svg?seed=admin',
  },
  {
    id: '2',
    username: 'jane_doe',
    email: 'jane.doe@example.com',
    phone: '+1 555-0101',
    birthdate: '1995-06-22',
    role: 'user',
    profilePicture: 'https://api.dicebear.com/9.x/avataaars/svg?seed=jane',
  },
  {
    id: '3',
    username: 'mod_sarah',
    email: 'sarah.moderator@example.com',
    phone: '+1 555-0102',
    birthdate: '1988-11-03',
    role: 'moderator',
    profilePicture: 'https://api.dicebear.com/9.x/avataaars/svg?seed=sarah',
  },
  {
    id: '4',
    username: 'john_smith',
    email: 'john.smith@example.com',
    phone: '+1 555-0103',
    birthdate: '1992-04-10',
    role: 'user',
    profilePicture: 'https://api.dicebear.com/9.x/avataaars/svg?seed=john',
  },
];
