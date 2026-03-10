import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DependentState } from './dependent-state';

describe('DependentState', () => {
  let component: DependentState;
  let fixture: ComponentFixture<DependentState>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DependentState]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DependentState);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
