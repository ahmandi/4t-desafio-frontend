import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanosListaComponent } from './planos-lista';

describe('PlanosListaComponent', () => {
  let component: PlanosListaComponent;
  let fixture: ComponentFixture<PlanosListaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlanosListaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlanosListaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
