import { Component, inject } from '@angular/core';
import { UsersStore } from '../../services/users.store';

@Component({
  selector: 'app-users',
  templateUrl: './users.page.html',
})
export class UsersPage {
  protected store = inject(UsersStore);

  constructor() {
    this.store.load();
  }
}