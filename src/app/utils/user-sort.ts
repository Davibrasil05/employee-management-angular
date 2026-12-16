import { User } from '../models/user.schema';

export type SortField = 'name' | 'age' | 'company' | 'city';
export type SortDirection = 'asc' | 'desc';

function textValue(user: User, field: SortField): string {
  if (field === 'company') return user.company.name;
  if (field === 'city') return user.address.city;
  return `${user.firstName} ${user.lastName}`;
}

export function sortUsers(users: User[], field: SortField, direction: SortDirection): User[] {
  return [...users].sort((a, b) => {
    const result =
      field === 'age' ? a.age - b.age : textValue(a, field).localeCompare(textValue(b, field));
    return direction === 'asc' ? result : -result;
  });
}
