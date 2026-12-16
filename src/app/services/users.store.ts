import { Injectable, inject, signal } from '@angular/core';
import { ApiService } from './api.service';
import { User } from '../models/user.schema';

@Injectable({ providedIn: 'root' })
export class UsersStore {
  private api = inject(ApiService);

  private _users = signal<User[]>([]);
  private _loading = signal(false);
  private _error = signal<string | null>(null);

  readonly users = this._users.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  load(force = false): void {
    // Data is cached: only fetch again if forced (e.g. "try again" button)
    if (this._users().length && !force) return;

    this._loading.set(true);
    this._error.set(null);

    this.api.getUsers().subscribe({
      next: (users) => {
        this._users.set(users);
        this._loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this._error.set('Não foi possível carregar os dados. Tente novamente mais tarde.');
        this._loading.set(false);
      },
    });
  }
}
