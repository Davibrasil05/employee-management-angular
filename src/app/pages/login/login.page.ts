import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LucideMail, LucideLock, LucideEye, LucideEyeOff, LucideCheck } from '@lucide/angular';
import { AuthService } from '../../services/auth.service';

type Field = 'email' | 'password';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, LucideMail, LucideLock, LucideEye, LucideEyeOff, LucideCheck],
  templateUrl: './login.page.html',
})
export class LoginPage {
  private fb = inject(NonNullableFormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  protected readonly features = [
    'Indicadores da equipe em tempo real',
    'Busca, filtros e ordenação combinados',
    'Gráficos por sexo, empresa e idade',
  ];

  protected readonly submitted = signal(false);
  protected readonly showPassword = signal(false);
  protected readonly loading = signal(false);

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  protected hasError(field: Field, error: string): boolean {
    const control = this.form.controls[field];
    return control.hasError(error) && (control.touched || this.submitted());
  }

  protected inputClass(field: Field): string {
    const control = this.form.controls[field];
    const invalid = control.invalid && (control.touched || this.submitted());
    return invalid
      ? 'border-red-400 focus:ring-red-100'
      : 'border-slate-200 focus:border-brand-500 focus:ring-brand-100';
  }

  protected togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  protected submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) return;

    this.loading.set(true);
    this.auth.login();
    // Short delay so the loading state is visible before navigating
    setTimeout(() => this.router.navigate(['/dashboard']), 600);
  }
}
