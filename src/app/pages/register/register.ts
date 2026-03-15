import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  user = {
    name: '',
    username: '',
    email: '',
    password: '',
    bio: '',
    skills: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register() {
    const payload = {
      ...this.user,
      skills: this.user.skills
        .split(',')
        .map(skill => skill.trim())
        .filter(skill => skill !== '')
    };

    console.log('Register payload envoyé :', payload);

    this.authService.register(payload).subscribe({
      next: (res: any) => {
        alert('Inscription réussie !');
        console.log('Réponse register :', res);
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Erreur register complète :', err);
        alert(err?.error?.error || JSON.stringify(err?.error) || 'Erreur lors de l’inscription');
      }
    });
  }
}
