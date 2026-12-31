import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewSopModal } from './new-sop-modal';

describe('NewSopModal', () => {
  let component: NewSopModal;
  let fixture: ComponentFixture<NewSopModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewSopModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewSopModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
