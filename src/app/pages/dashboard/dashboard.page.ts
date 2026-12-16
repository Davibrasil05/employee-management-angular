import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LucideUsers, LucideMars, LucideVenus, LucideCalendar, LucideArrowUp, LucideArrowDown } from '@lucide/angular';
import { AuthService } from '../../services/auth.service';
import { UsersStore } from '../../services/users.store';
import { StatCard } from '../../components/stat-card/stat-card';
import { averageAge, countByGender, oldestUser, youngestUser } from '../../utils/user-stats';

@Component({
  selector: 'app-dashboard',
  imports: [StatCard, LucideUsers, LucideMars, LucideVenus, LucideCalendar, LucideArrowUp, LucideArrowDown],
  templateUrl: './dashboard.page.html',
})
export class DashboardPage {
  private auth = inject(AuthService);
  private router = inject(Router);
  protected store = inject(UsersStore);

  protected total = computed(() => this.store.users().length);
  protected men = computed(() => countByGender(this.store.users(), 'male'));
  protected women = computed(() => countByGender(this.store.users(), 'female'));
  protected avgAge = computed(() => averageAge(this.store.users()));
  protected oldest = computed(() => oldestUser(this.store.users()));
  protected youngest = computed(() => youngestUser(this.store.users()));

  constructor() {
    this.store.load();
  }

  protected logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}