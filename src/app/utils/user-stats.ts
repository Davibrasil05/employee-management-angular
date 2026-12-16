import { User } from '../models/user.schema';

export interface CompanyCount {
  name: string;
  count: number;
}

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

export function topCompanies(users: User[], limit: number): CompanyCount[] {
  const counts = new Map<string, number>();
  for (const u of users) {
    const name = u.company.name;
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }

  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, limit);
}
