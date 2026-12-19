import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SOPMaintenance } from './sopmaintenance';

describe('SOPMaintenance', () => {
  let component: SOPMaintenance;
  let fixture: ComponentFixture<SOPMaintenance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SOPMaintenance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SOPMaintenance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
