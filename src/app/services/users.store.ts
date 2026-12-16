import { Injectable, inject, signal} from '@angular/core';
import { ApiService } from './api.service';
import { User } from '../models/user.schema';

@Injectable({ providedIn: 'root' })
export class UsersStore {
    private api = inject(ApiService);

    readonly users = signal<User[]>([]);
    readonly loading = signal(false);
    readonly error = signal<string | null>(null);

    load(force = false): void {
        if (this.users().length && !force) return; 

        this.loading.set(true);
        this.error.set(null)
        
        this.api.getUsers().subscribe({
            next: (users) => {
                this.users.set(users);
                this.loading.set(false);
            },
            error: (err) => {
                console.log(err)
                this.error.set("Não foi possível carregar os dados. Tente novamente mais tarde.");
                this.loading.set(false);
            }
        });
    }
}
