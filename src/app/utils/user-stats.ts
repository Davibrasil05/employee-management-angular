import { User } from '../models/user.schema';

export function countByGender(users: User[], gender: User['gender']): number {
  return users.filter((u) => u.gender === gender).length;
}

export function averageAge(users: User[]): number {
  if (users.length === 0) return 0;

  const total = users.reduce((sum, u) => sum + u.age, 0);
  return Math.round(total / users.length);
}

export function oldestUser(users: User[]): User | undefined {
  return users.reduce<User | undefined>((oldest, u) => (!oldest || u.age > oldest.age ? u : oldest), undefined);
}

export function youngestUser(users: User[]): User | undefined {
  return users.reduce<User | undefined>((youngest, u) => (!youngest || u.age < youngest.age ? u : youngest), undefined);
}