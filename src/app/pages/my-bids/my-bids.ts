import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';

import { JobsService } from '../../services/jobs';

@Component({

  selector: 'app-my-bids',

  standalone: true,

  imports: [CommonModule, RouterModule],

  templateUrl: './my-bids.html',

  styleUrls: ['./my-bids.css']

})

export class MyBidsComponent implements OnInit {

  applications: any[] = [];

  loading = true;

  constructor(

    private jobsService: JobsService,

    private cdr: ChangeDetectorRef

  ) {}

  ngOnInit(): void {

    this.loadApplications();

  }

  loadApplications(): void {

    this.loading = true;

    this.jobsService.getApplications().subscribe({

      next: (res: any[]) => {

        console.log('Candidatures reçues :', res);

        this.applications = Array.isArray(res) ? res : [];

        this.loading = false;

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.error('Erreur chargement candidatures :', err);

        this.applications = [];

        this.loading = false;

        this.cdr.detectChanges();

      }

    });

  }

  deleteApplication(applicationId: string): void {

    const confirmed = confirm('Voulez-vous retirer cette candidature ?');

    if (!confirmed) return;

    this.jobsService.deleteApplication(applicationId).subscribe({

      next: () => {

        alert('Candidature retirée avec succès');

        this.loadApplications();

      },

      error: (err: any) => {

        console.error('Erreur suppression candidature :', err);

        alert('Erreur lors de la suppression de la candidature');

      }

    });

  }

}
 