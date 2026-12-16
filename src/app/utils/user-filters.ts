import { User } from '../models/user.schema';

export interface UserFilters {
  gender: string;
  minAge: number | null;
  maxAge: number | null;
  company: string;
  state: string;
}

export function matchesFilters(user: User, filters: UserFilters): boolean {
  if (filters.gender && user.gender !== filters.gender) return false;
  if (filters.company && user.company.name !== filters.company) return false;
  if (filters.state && user.address.state !== filters.state) return false;

  if (filters.minAge !== null && user.age < filters.minAge) return false;
  if (filters.maxAge !== null && user.age > filters.maxAge) return false;

  return true;
}

export function uniqueSorted(values: string[]): string[] {
  return [...new Set(values)].sort();
}
