import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  credentials = {
    email: '',
    password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    console.log('Login payload envoyé :', this.credentials);

    this.authService.login(this.credentials).subscribe({
      next: (res: any) => {
        console.log('Réponse login :', res);
        localStorage.setItem('token', res.token);
        alert('Connexion réussie !');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Erreur login :', err);
        alert(err?.error?.error || 'Erreur lors de la connexion');
      }
    });
  }
}
