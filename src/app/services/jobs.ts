import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({

  providedIn: 'root'

})

export class JobsService {

  private API_URL = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  searchJobs() {

    return this.http.get<any[]>(`${this.API_URL}/jobs`);

  }

  getJobById(jobId: string) {

    return this.http.get<any>(`${this.API_URL}/jobs/${jobId}`);

  }

  createJob(jobData: any) {

    return this.http.post(`${this.API_URL}/jobs`, jobData);

  }

  updateJob(jobId: string, jobData: any) {

    return this.http.put(`${this.API_URL}/jobs/${jobId}`, jobData);

  }

  deleteJob(jobId: string) {

    return this.http.delete(`${this.API_URL}/jobs/${jobId}`);

  }

  applyToJob(jobId: string) {

    return this.http.post(`${this.API_URL}/jobs/${jobId}/apply`, {});

  }

  getApplications() {

    return this.http.get<any[]>(`${this.API_URL}/applications`);

  }

  deleteApplication(applicationId: string) {

    return this.http.delete(`${this.API_URL}/applications/${applicationId}`);

  }

  getMyPostings() {

    return this.http.get<any[]>(`${this.API_URL}/jobs`);

  }

}
 