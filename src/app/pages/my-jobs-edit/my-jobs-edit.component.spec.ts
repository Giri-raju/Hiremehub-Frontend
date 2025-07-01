import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyJobsEditComponent } from './my-jobs-edit.component';

describe('MyJobsEditComponent', () => {
  let component: MyJobsEditComponent;
  let fixture: ComponentFixture<MyJobsEditComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MyJobsEditComponent]
    });
    fixture = TestBed.createComponent(MyJobsEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
