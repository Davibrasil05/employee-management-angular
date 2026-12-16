import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { User, UsersResponseSchema } from '../models/user.schema';

const API_URL = 'https://dummyjson.com';

@Injectable({ providedIn: 'root' })
export class ApiService {
    private http = inject(HttpClient);

    getUsers(): Observable<User[]> {
        return this.http
            .get<unknown>(`${API_URL}/users?limit=0`)
            .pipe(map((res) => UsersResponseSchema.parse(res).users));
    }
}