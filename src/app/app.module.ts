import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './auth/login/login.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { TokenInterceptor } from './interceptors/token';
import { RegisterJobseekerComponent } from './auth/register-jobseeker/register-jobseeker.component';
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './auth/reset-password/reset-password.component';
import { RegisterEmployerComponent } from './auth/register-employer/register-employer.component';
import { RegisterAsComponent } from './auth/register-as/register-as.component';
import { JobseekerHomeComponent } from './pages/jobseeker-home/jobseeker-home.component';
import { JobseekerHeaderComponent } from './pages/jobseeker-header/jobseeker-header.component';
import { EmployerHomeComponent } from './pages/employer-home/employer-home.component';
import { EmployerHeaderComponent } from './pages/employer-header/employer-header.component';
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
import { FooterComponent } from './pages/footer/footer.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterJobseekerComponent,
    ForgotPasswordComponent,
    ResetPasswordComponent,
    RegisterEmployerComponent,
    RegisterAsComponent,
    JobseekerHomeComponent,
    JobseekerHeaderComponent,
    EmployerHomeComponent,
    EmployerHeaderComponent,
    LandingPageComponent,
    JobseekerProfileComponent,
    EmployerProfileComponent,
    JobseekerProfileEditComponent,
    EmployerProfileEditComponent,
    JobSearchComponent,
    JobDetailComponent,
    JobseekerApplicationsComponent,
    JobseekerApplicationDetailComponent,
    JobPostFormComponent,
    MyJobsComponent,
    MyJobsEditComponent,
    ApplicationsComponent,
    FooterComponent,
    NotFoundComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
