import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService } from '../../services/users';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {

  user: any = null;
  loading = true;

  constructor(private usersService: UsersService) {}

  ngOnInit(): void {

    console.log("Profile loaded");

    this.usersService.getMe().subscribe({
      next: (data: any) => {
        console.log("User data:", data);
        this.user = data;
        this.loading = false;
      },
      error: (err) => {
        console.error("Erreur profil:", err);
        this.loading = false;
      }
    });

  }
}