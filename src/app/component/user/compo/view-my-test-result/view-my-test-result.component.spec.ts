import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewMyTestResultComponent } from './view-my-test-result.component';

describe('ViewMyTestResultComponent', () => {
  let component: ViewMyTestResultComponent;
  let fixture: ComponentFixture<ViewMyTestResultComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewMyTestResultComponent]
    });
    fixture = TestBed.createComponent(ViewMyTestResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
