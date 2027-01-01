import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sopedit } from './sopedit';

describe('Sopedit', () => {
  let component: Sopedit;
  let fixture: ComponentFixture<Sopedit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sopedit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sopedit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
