import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobseekerProfileEditComponent } from './jobseeker-profile-edit.component';

describe('JobseekerProfileEditComponent', () => {
  let component: JobseekerProfileEditComponent;
  let fixture: ComponentFixture<JobseekerProfileEditComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [JobseekerProfileEditComponent]
    });
    fixture = TestBed.createComponent(JobseekerProfileEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
