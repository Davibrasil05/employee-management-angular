import { Component, computed, inject} from '@angular/core';
import { LucideUsers, LucideMars, LucideVenus, LucideCalendar, LucideArrowUp, LucideArrowDown } from '@lucide/angular';
import { Header } from '../../components/header/header';
import { UsersStore } from '../../services/users.store';
import { StatCard } from '../../components/stat-card/stat-card';
import { averageAge, countByGender, oldestUser, youngestUser } from '../../utils/user-stats';

@Component({
  selector: 'app-dashboard',
  imports: [Header, StatCard, LucideUsers, LucideMars, LucideVenus, LucideCalendar, LucideArrowUp, LucideArrowDown],  
  templateUrl: './dashboard.page.html',
})
export class DashboardPage {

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

}