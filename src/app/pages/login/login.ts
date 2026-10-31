
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { switchMap, finalize } from 'rxjs';

import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  email = '';
  password = '';

  loading = signal(false);
  errorMessage = signal('');
  showPassword = signal(false);

  onSubmit(): void {
    if (!this.email.trim() || !this.password) {
      this.errorMessage.set('Veuillez remplir tous les champs.');
      return;
    }

    if (this.loading()) return;

    this.loading.set(true);
    this.errorMessage.set('');

    this.authService.getCsrfToken().pipe(
      switchMap(() =>
        this.authService.login({
          email: this.email.trim(),
          password: this.password
        })
      ),
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.errorMessage.set(
          'Connexion impossible. Vérifiez vos identifiants et réessayez.'
        );
      }
    });
  }

  togglePassword(): void {
    this.showPassword.update(value => !value);
  }
}
