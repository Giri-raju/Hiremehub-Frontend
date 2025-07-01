import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobseekerApplicationDetailComponent } from './jobseeker-application-detail.component';

describe('JobseekerApplicationDetailComponent', () => {
  let component: JobseekerApplicationDetailComponent;
  let fixture: ComponentFixture<JobseekerApplicationDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [JobseekerApplicationDetailComponent]
    });
    fixture = TestBed.createComponent(JobseekerApplicationDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
