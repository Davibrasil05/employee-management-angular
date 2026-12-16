import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideSearch } from '@lucide/angular';
import { Header } from '../../components/header/header';
import { UsersStore } from '../../services/users.store';
import { matchesSearch } from '../../utils/user-search';

@Component({
  selector: 'app-users',
  imports: [Header, FormsModule, LucideSearch],
  templateUrl: './users.page.html',
})
export class UsersPage {
  protected store = inject(UsersStore);

  protected search = signal('');
    
  protected filteredUsers = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.store.users().filter((user) => matchesSearch(user, term));
  });

  constructor() {
    this.store.load();
  }
}