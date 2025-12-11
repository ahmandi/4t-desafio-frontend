import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BeneficiarioFormComponent } from './beneficiario-form';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { BeneficiarioService } from '../beneficiarios.service';
import { PlanoService } from '../../planos/planos.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { SharedModule } from '../../shared/shared.module';
import { provideNgxMask } from 'ngx-mask';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

describe('BeneficiarioFormComponent', () => {
  let component: BeneficiarioFormComponent;
  let fixture: ComponentFixture<BeneficiarioFormComponent>;

  let beneficiarioServiceMock: any;
  let planoServiceMock: any;
  let routerMock: any;
  let routeMock: any;

  beforeEach(async () => {
    beneficiarioServiceMock = {
      createBeneficiario: jasmine.createSpy('createBeneficiario').and.returnValue(of({})),
      updateBeneficiario: jasmine.createSpy('updateBeneficiario').and.returnValue(of({})),
      getBeneficiario: jasmine.createSpy('getBeneficiario').and.returnValue(of({}))
    };

    planoServiceMock = {
      getPlanos: jasmine.createSpy('getPlanos').and.returnValue(
        of([
          { id: 1, nome: 'Plano Ouro' },
          { id: 2, nome: 'Plano Prata' }
        ])
      )
    };

    routerMock = {
      navigate: jasmine.createSpy('navigate')
    };

    routeMock = {
      snapshot: { paramMap: { get: () => null } }
    };

    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatIconModule,
        MatCardModule,
        MatSelectModule,
        MatDatepickerModule,
        MatNativeDateModule,
        SharedModule,
        BrowserAnimationsModule
      ],
      declarations: [BeneficiarioFormComponent],
      providers: [
        { provide: BeneficiarioService, useValue: beneficiarioServiceMock },
        { provide: PlanoService, useValue: planoServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: ActivatedRoute, useValue: routeMock },
        { provide: ToastrService, useValue: { success: () => {}, error: () => {}, info: () => {}, warning: () => {} }},
        provideNgxMask(),
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BeneficiarioFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve iniciar com o formulário inválido', () => {
    expect(component.form.valid).toBeFalse();
  });

  it('deve continuar inválido ao preencher nome_completo e deixar planoId vazio', () => {
    component.form.get('nome_completo')?.setValue('José da Silva');

    expect(component.form.valid).toBeFalse();
  });

  it('não deve chamar createBeneficiario ao enviar formulário inválido', () => {
    component.onSubmit();

    expect(beneficiarioServiceMock.createBeneficiario).not.toHaveBeenCalled();
  });

  it('deve chamar createBeneficiario ao enviar formulário válido', () => {
    component.form.setValue({
      nome_completo: 'José da Silva',
      cpf: '94830781050',
      data_nascimento: '1990-02-01',
      planoId: '2',
      status: 'ATIVO',
      data_cadastro: ''
    });
    
    expect(component.form.valid).toBeTrue();

    component.onSubmit();

    expect(beneficiarioServiceMock.createBeneficiario).toHaveBeenCalled();
    expect(routerMock.navigate).toHaveBeenCalledWith(['/beneficiarios']);
  });
});
