import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Router, RouterModule } from '@angular/router';

import { JobsService } from '../../services/jobs';

@Component({

  selector: 'app-create-job',

  standalone: true,

  imports: [CommonModule, FormsModule, RouterModule],

  templateUrl: './create-job.html',

  styleUrl: './create-job.css'

})

export class CreateJobComponent {

  title = '';

  category = '';

  budget: number | null = null;

  description = '';

  loading = false;

  constructor(

    private jobsService: JobsService,

    private router: Router

  ) {}

  createJob() {

    if (!this.title || !this.category || !this.budget || !this.description) {

      alert('Veuillez remplir tous les champs');

      return;

    }

    this.loading = true;

    const jobData = {

      title: this.title,

      category: this.category,

      budget: this.budget,

      description: this.description

    };

    this.jobsService.createJob(jobData).subscribe({

      next: (res: any) => {

        console.log('Job créé :', res);

        this.loading = false;

        alert('Emploi créé avec succès !');

        this.router.navigate(['/jobs']);

      },

      error: (err: any) => {

        console.error('Erreur création job :', err);

        this.loading = false;

        alert("Erreur lors de la création de l'emploi");

      }

    });

  }

}
 