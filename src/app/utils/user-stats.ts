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
  let oldest = users[0];
  for (const u of users) {
    if (u.age > oldest.age) oldest = u;
  }
  return oldest;
}

export function youngestUser(users: User[]): User | undefined {
  let youngest = users[0];
  for (const u of users) {
    if (u.age < youngest.age) youngest = u;
  }
  return youngest;
}