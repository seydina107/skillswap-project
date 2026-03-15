import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { ActivatedRoute, RouterModule } from '@angular/router';

import { JobsService } from '../../services/jobs';

@Component({

  selector: 'app-job-details',

  standalone: true,

  imports: [CommonModule, RouterModule],

  templateUrl: './job-details.html',

  styleUrl: './job-details.css'

})

export class JobDetailsComponent implements OnInit {

  job: any = null;

  loading = true;

  jobId = '';

  constructor(

    private route: ActivatedRoute,

    private jobsService: JobsService

  ) {}

  ngOnInit(): void {

    this.jobId = this.route.snapshot.paramMap.get('id') || '';

    if (!this.jobId) {

      this.loading = false;

      return;

    }

    this.jobsService.getJobById(this.jobId).subscribe({

      next: (res: any) => {

        this.job = res;

        this.loading = false;

      },

      error: (err: any) => {

        console.error('Erreur chargement job', err);

        this.loading = false;

      }

    });

  }

  applyToJob(): void {

    if (!this.jobId) return;

    this.jobsService.applyToJob(this.jobId).subscribe({

      next: () => {

        alert('Candidature envoyée');

      },

      error: (err: any) => {

        console.error(err);

        alert("Erreur lors de la candidature");

      }

    });

  }

}
 