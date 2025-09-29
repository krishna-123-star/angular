import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PROFILE } from './profile';

describe('PROFILE', () => {
  let component: PROFILE;
  let fixture: ComponentFixture<PROFILE>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PROFILE]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PROFILE);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
