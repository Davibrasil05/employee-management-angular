import { Component, input } from '@angular/core';

@Component({
  selector: 'app-chart-card',
  templateUrl: './chart-card.html',
  host: { class: 'block' },
})
export class ChartCard {
  title = input.required<string>();
}
