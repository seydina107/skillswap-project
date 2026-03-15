import { Routes } from '@angular/router';
import { JobsComponent } from './pages/jobs/jobs';
import { JobDetailsComponent } from './pages/job-details/job-details';
import { CreateJobComponent } from './pages/create-job/create-job';
import { MyBidsComponent } from './pages/my-bids/my-bids';
import { MyPostingsComponent } from './pages/my-postings/my-postings';
import { EditJobComponent } from './pages/edit-job/edit-job';

export const routes: Routes = [
 { path: '', redirectTo: 'jobs', pathMatch: 'full' },
 { path: 'jobs', component: JobsComponent },
 { path: 'job-details/:id', component: JobDetailsComponent },
 { path: 'create-job', component: CreateJobComponent },
 { path: 'my-bids', component: MyBidsComponent },
 { path: 'my-postings', component: MyPostingsComponent },
 { path: 'edit-job/:id', component: EditJobComponent }
];