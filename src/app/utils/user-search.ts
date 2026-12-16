import { User } from '../models/user.schema';

export function matchesSearch(user: User, term: string): boolean {
  if (!term) return true;

  const fields = [
    user.firstName,
    user.lastName,
    `${user.firstName} ${user.lastName}`,
    user.email,
    user.company.name,
  ];
  return fields.some((field) => field.toLowerCase().includes(term));
}
