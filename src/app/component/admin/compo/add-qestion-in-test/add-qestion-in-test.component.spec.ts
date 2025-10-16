import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddQestionInTestComponent } from './add-qestion-in-test.component';

describe('AddQestionInTestComponent', () => {
  let component: AddQestionInTestComponent;
  let fixture: ComponentFixture<AddQestionInTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddQestionInTestComponent]
    });
    fixture = TestBed.createComponent(AddQestionInTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
