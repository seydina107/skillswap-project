import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';

import { JobsService } from '../../services/jobs';

@Component({

  selector: 'app-my-postings',

  standalone: true,

  imports: [CommonModule, RouterModule],

  templateUrl: './my-postings.html',

  styleUrls: ['./my-postings.css']

})

export class MyPostingsComponent implements OnInit {

  jobs: any[] = [];

  loading = true;

  constructor(

    private jobsService: JobsService,

    private cdr: ChangeDetectorRef

  ) {}

  ngOnInit(): void {

    this.loadMyPostings();

  }

  loadMyPostings(): void {

    this.loading = true;

    this.jobsService.getMyPostings().subscribe({

      next: (res: any[]) => {

        console.log('Mes publications reçues :', res);

        this.jobs = Array.isArray(res) ? res : [];

        this.loading = false;

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.error('Erreur chargement publications :', err);

        this.jobs = [];

        this.loading = false;

        this.cdr.detectChanges();

      }

    });

  }

  deleteJob(jobId: string): void {

    const confirmed = confirm('Voulez-vous supprimer cet emploi ?');

    if (!confirmed) return;

    this.jobsService.deleteJob(jobId).subscribe({

      next: () => {

        alert('Emploi supprimé avec succès');

        this.loadMyPostings();

      },

      error: (err: any) => {

        console.error("Erreur suppression emploi :", err);

        alert("Erreur lors de la suppression de l'emploi");

      }

    });

  }

}
 