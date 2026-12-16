import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="p-8">
      <h1 class="text-2xl font-bold">Dashboard</h1>
      <button (click)="logout()" class="mt-4 text-blue-600 underline">Sair</button>
    </div>
  `,
})
export class DashboardPage {
  private auth = inject(AuthService);
  private router = inject(Router);

  protected logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
