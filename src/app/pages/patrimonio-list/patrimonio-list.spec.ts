import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatrimonioList } from './patrimonio-list';

describe('PatrimonioList', () => {
  let component: PatrimonioList;
  let fixture: ComponentFixture<PatrimonioList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatrimonioList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatrimonioList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
