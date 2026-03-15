import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { JobsService } from '../../services/jobs';
@Component({
 selector: 'app-jobs',
 standalone: true,
 imports: [CommonModule, RouterModule],
 templateUrl: './jobs.html',
 styleUrls: ['./jobs.css']
})
export class JobsComponent implements OnInit {
 jobs: any[] = [];
 loading = true;
 constructor(
   private jobsService: JobsService,
   private cdr: ChangeDetectorRef
 ) {}
 ngOnInit(): void {
   this.loadJobs();
 }
 loadJobs(): void {
   this.loading = true;
   this.jobsService.searchJobs().subscribe({
     next: (data: any[]) => {
       console.log('Jobs reçus :', data);
       this.jobs = Array.isArray(data) ? data : [];
       this.loading = false;
       this.cdr.detectChanges();
     },
     error: (err: any) => {
       console.error('Erreur chargement jobs :', err);
       this.jobs = [];
       this.loading = false;
       this.cdr.detectChanges();
     }
   });
 }
 apply(jobId: string): void {
   this.jobsService.applyToJob(jobId).subscribe({
     next: () => {
       alert('Candidature envoyée !');
     },
     error: (err: any) => {
       console.error('Erreur candidature :', err);
       alert("Erreur lors de l'envoi de la candidature");
     }
   });
 }
}