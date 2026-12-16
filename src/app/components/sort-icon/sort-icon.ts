import { Component, input } from '@angular/core';
import { LucideArrowDown, LucideArrowUp, LucideArrowUpDown } from '@lucide/angular';
import { SortDirection } from '../../utils/user-sort';

@Component({
  selector: 'app-sort-icon',
  imports: [LucideArrowUp, LucideArrowDown, LucideArrowUpDown],
  templateUrl: './sort-icon.html',
  host: { class: 'inline-flex' },
})
export class SortIcon {
  direction = input<SortDirection | null>(null);
}