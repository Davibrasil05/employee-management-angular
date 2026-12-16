import { Component, inject } from '@angular/core';
import { UsersStore } from '../../services/users.store';
import { Header } from '../../components/header/header';

@Component({
  selector: 'app-users',
  imports: [Header],
  templateUrl: './users.page.html',
})
export class UsersPage {
  protected store = inject(UsersStore);

  constructor() {
    this.store.load();
  }
}