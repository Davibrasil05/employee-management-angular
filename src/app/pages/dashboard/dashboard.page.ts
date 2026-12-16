import { Component, computed, inject } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import {
  LucideUsers,
  LucideMars,
  LucideVenus,
  LucideCalendar,
  LucideArrowUp,
  LucideArrowDown,
} from '@lucide/angular';
import { Header } from '../../components/header/header';
import { UsersStore } from '../../services/users.store';
import { StatCard } from '../../components/stat-card/stat-card';
import { ChartCard } from '../../components/chart-card/chart-card';
import {
  averageAge,
  countByGender,
  oldestUser,
  topCompanies,
  youngestUser,
} from '../../utils/user-stats';
import { LoadingState } from '../../components/loading-state/loading-state';
import { ErrorState } from '../../components/error-state/error-state';

// Same values as the brand-600 and accent-500 tokens in styles.css
const BRAND = '#3b34e8';
const ACCENT = '#5fcf3a';

@Component({
  selector: 'app-dashboard',
  imports: [
    Header,
    StatCard,
    ChartCard,
    LoadingState,
    ErrorState,
    BaseChartDirective,
    LucideUsers,
    LucideMars,
    LucideVenus,
    LucideCalendar,
    LucideArrowUp,
    LucideArrowDown,
  ],
  templateUrl: './dashboard.page.html',
  providers: [provideCharts(withDefaultRegisterables())],
})
export class DashboardPage {
  protected store = inject(UsersStore);

  protected total = computed(() => this.store.users().length);
  protected men = computed(() => countByGender(this.store.users(), 'male'));
  protected women = computed(() => countByGender(this.store.users(), 'female'));
  protected avgAge = computed(() => averageAge(this.store.users()));
  protected oldest = computed(() => oldestUser(this.store.users()));
  protected youngest = computed(() => youngestUser(this.store.users()));

  protected genderChart = computed<ChartData<'doughnut'>>(() => ({
    labels: ['Homens', 'Mulheres'],
    datasets: [
      { data: [this.men(), this.women()], backgroundColor: [BRAND, ACCENT], borderWidth: 0 },
    ],
  }));

  protected ageByGenderChart = computed<ChartData<'bar'>>(() => {
    const users = this.store.users();
    return {
      labels: ['Homens', 'Mulheres'],
      datasets: [
        {
          label: 'Média de idade',
          data: [
            averageAge(users.filter((u) => u.gender === 'male')),
            averageAge(users.filter((u) => u.gender === 'female')),
          ],
          backgroundColor: [BRAND, ACCENT],
          borderRadius: 8,
        },
      ],
    };
  });

  protected companyChart = computed<ChartData<'bar'>>(() => {
    const top = topCompanies(this.store.users(), 10);
    return {
      labels: top.map((c) => c.name),
      datasets: [
        {
          label: 'Funcionários',
          data: top.map((c) => c.count),
          backgroundColor: BRAND,
          borderRadius: 6,
        },
      ],
    };
  });

  protected doughnutOptions: ChartOptions<'doughnut'> = {
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } },
  };

  protected ageOptions: ChartOptions<'bar'> = {
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } },
  };

  protected companyOptions: ChartOptions<'bar'> = {
    maintainAspectRatio: false,
    indexAxis: 'y',
    plugins: { legend: { display: false } },
    scales: {
      x: { beginAtZero: true, ticks: { stepSize: 1 } },
      y: {
        ticks: {
          // Long company names get cut off on small screens; the tooltip still shows the full name
          callback(value) {
            const label = this.getLabelForValue(Number(value));
            return label.length > 18 ? label.slice(0, 18) + '…' : label;
          },
        },
      },
    },
  };

  constructor() {
    this.store.load();
  }
}
