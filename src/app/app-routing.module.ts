import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { RegisterJobseekerComponent } from './auth/register-jobseeker/register-jobseeker.component';
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './auth/reset-password/reset-password.component';
import { RegisterEmployerComponent } from './auth/register-employer/register-employer.component';
import { RegisterAsComponent } from './auth/register-as/register-as.component';
import { JobseekerHomeComponent } from './pages/jobseeker-home/jobseeker-home.component';
import { EmployerHomeComponent } from './pages/employer-home/employer-home.component';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import { JobseekerProfileComponent } from './pages/jobseeker-profile/jobseeker-profile.component';
import { EmployerProfileComponent } from './pages/employer-profile/employer-profile.component';
import { JobseekerProfileEditComponent } from './pages/jobseeker-profile-edit/jobseeker-profile-edit.component';
import { EmployerProfileEditComponent } from './pages/employer-profile-edit/employer-profile-edit.component';
import { JobSearchComponent } from './pages/job-search/job-search.component';
import { JobDetailComponent } from './pages/job-detail/job-detail.component';
import { JobseekerApplicationsComponent } from './pages/jobseeker-applications/jobseeker-applications.component';
import { JobseekerApplicationDetailComponent } from './pages/jobseeker-application-detail/jobseeker-application-detail.component';
import { JobPostFormComponent } from './pages/job-post-form/job-post-form.component';
import { MyJobsComponent } from './pages/my-jobs/my-jobs.component';
import { MyJobsEditComponent } from './pages/my-jobs-edit/my-jobs-edit.component';
import { ApplicationsComponent } from './pages/applications/applications.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

const routes: Routes = [
  {path: '',redirectTo: 'landing',pathMatch:'full'},
  {path:'landing',component:LandingPageComponent},
  /*Home pages are protected,user must be logged in*/
  {path:'jobseeker-home',component:JobseekerHomeComponent,canActivate:[AuthGuard]},
  {path:'employer-home',component:EmployerHomeComponent,canActivate:[AuthGuard]},
  {path:'login',component:LoginComponent},
  {path:'register-jobseeker',component:RegisterJobseekerComponent},
  {path:'forget-password',component:ForgotPasswordComponent},
  {path:'reset-password',component:ResetPasswordComponent},
  {path:'register-employer',component:RegisterEmployerComponent},
  {path:'register-as',component:RegisterAsComponent},
  {path:'jobseeker-profile',component:JobseekerProfileComponent},
  {path:'employer-profile',component:EmployerProfileComponent},
  {path:'jobseeker-profile-edit',component:JobseekerProfileEditComponent},
  {path:'employer-profile-edit',component:EmployerProfileEditComponent},
  {path:'search-jobs',component:JobSearchComponent},
  {path: 'job-details/:id',component: JobDetailComponent },
  {path: 'jobseeker-applications',component:JobseekerApplicationsComponent},
  {path: 'applications/:id',component:JobseekerApplicationDetailComponent},
  {path: 'job-post',component:JobPostFormComponent},
  {path: 'employer-jobs',component:MyJobsComponent},
  {path: 'edit-my-job/:id',component:MyJobsEditComponent},
  {path: 'job-applications/:jobId',component:ApplicationsComponent},
  { path: '**', component: NotFoundComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
