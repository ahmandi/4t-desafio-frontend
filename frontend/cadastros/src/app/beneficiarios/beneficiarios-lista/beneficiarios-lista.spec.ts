import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeneficiariosListaComponent } from './beneficiarios-lista';

describe('BeneficiariosListaComponent', () => {
  let component: BeneficiariosListaComponent;
  let fixture: ComponentFixture<BeneficiariosListaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BeneficiariosListaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeneficiariosListaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
