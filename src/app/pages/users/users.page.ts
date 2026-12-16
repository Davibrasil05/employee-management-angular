import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideChevronDown, LucideSearch } from '@lucide/angular';
import { Header } from '../../components/header/header';
import { UsersStore } from '../../services/users.store';
import { matchesSearch } from '../../utils/user-search';
import { matchesFilters, uniqueSorted } from '../../utils/user-filters';
import { SortDirection, SortField, sortUsers } from '../../utils/user-sort';
import { UserDetailModal } from '../../components/user-detail-modal/user-detail-modal';
import { User } from '../../models/user.schema';
import { LoadingState } from '../../components/loading-state/loading-state';
import { ErrorState } from '../../components/error-state/error-state';
import { SortIcon } from '../../components/sort-icon/sort-icon';

@Component({
  selector: 'app-users',
  imports: [
    Header,
    FormsModule,
    LucideSearch,
    LucideChevronDown,
    UserDetailModal,
    LoadingState,
    ErrorState,
    SortIcon,
  ],
  templateUrl: './users.page.html',
})
export class UsersPage {
  protected store = inject(UsersStore);

  protected search = signal('');
  protected gender = signal('');
  protected minAge = signal<number | null>(null);
  protected maxAge = signal<number | null>(null);
  protected company = signal('');
  protected state = signal('');
  protected selectedUser = signal<User | null>(null);

  protected sortField = signal<SortField | null>(null);
  protected sortDirection = signal<SortDirection>('asc');

  protected companies = computed(() => uniqueSorted(this.store.users().map((u) => u.company.name)));
  protected states = computed(() => uniqueSorted(this.store.users().map((u) => u.address.state)));

  protected filteredUsers = computed(() => {
    const term = this.search().trim().toLowerCase();
    const filters = {
      gender: this.gender(),
      minAge: this.minAge(),
      maxAge: this.maxAge(),
      company: this.company(),
      state: this.state(),
    };

    const result = this.store
      .users()
      .filter((user) => matchesSearch(user, term) && matchesFilters(user, filters));

    const field = this.sortField();
    return field ? sortUsers(result, field, this.sortDirection()) : result;
  });

  constructor() {
    this.store.load();
  }

  protected clearFilters(): void {
    this.search.set('');
    this.gender.set('');
    this.minAge.set(null);
    this.maxAge.set(null);
    this.company.set('');
    this.state.set('');
    this.sortField.set(null);
    this.sortDirection.set('asc');
  }

  protected toggleSort(field: SortField): void {
    if (this.sortField() === field) {
      this.sortDirection.update((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      this.sortField.set(field);
      this.sortDirection.set('asc');
    }
  }

  protected sortDirectionFor(field: SortField): SortDirection | null {
    return this.sortField() === field ? this.sortDirection() : null;
  }
}
