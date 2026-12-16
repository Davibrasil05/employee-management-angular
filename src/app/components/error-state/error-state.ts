import { Component, input, output } from '@angular/core';
import { LucideCloudOff } from '@lucide/angular';

@Component({
  selector: 'app-error-state',
  imports: [LucideCloudOff],
  templateUrl: './error-state.html',
})
export class ErrorState {
  message = input.required<string>();
  retry = output<void>();
}
