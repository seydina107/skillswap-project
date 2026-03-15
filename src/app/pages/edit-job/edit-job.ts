import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { JobsService } from '../../services/jobs';
@Component({
 selector: 'app-edit-job',
 standalone: true,
 imports: [CommonModule, FormsModule, RouterModule],
 templateUrl: './edit-job.html',
 styleUrl: './edit-job.css'
})
export class EditJobComponent implements OnInit {
 jobId = '';
 title = '';
 category = '';
 budget: number | null = null;
 description = '';
 loading = true;
 saving = false;
 constructor(
   private route: ActivatedRoute,
   private router: Router,
   private jobsService: JobsService
 ) {}
 ngOnInit(): void {
   this.jobId = this.route.snapshot.paramMap.get('id') || '';
   if (!this.jobId) {
     this.loading = false;
     alert('ID de job introuvable');
     return;
   }
   this.jobsService.getJobById(this.jobId).subscribe({
     next: (job: any) => {
       this.title = job.title;
       this.category = job.category;
       this.budget = job.budget;
       this.description = job.description;
       this.loading = false;
     },
     error: (err: any) => {
       console.error('Erreur chargement job :', err);
       this.loading = false;
       alert('Impossible de charger cet emploi');
     }
   });
 }
 updateJob(): void {
   if (!this.title || !this.category || !this.budget || !this.description) {
     alert('Veuillez remplir tous les champs');
     return;
   }
   this.saving = true;
   const jobData = {
     title: this.title,
     category: this.category,
     budget: this.budget,
     description: this.description
   };
   this.jobsService.updateJob(this.jobId, jobData).subscribe({
     next: () => {
       this.saving = false;
       alert('Emploi modifié avec succès');
       this.router.navigate(['/my-postings']);
     },
     error: (err: any) => {
       console.error('Erreur modification job :', err);
       this.saving = false;
       alert("Erreur lors de la modification de l'emploi");
     }
   });
 }
}