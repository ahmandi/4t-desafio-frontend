import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { PlanoFormComponent } from './plano-form';
import { PlanoService } from '../planos.service';
import { of } from 'rxjs';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';


describe('PlanoFormComponent', () => {
  let component: PlanoFormComponent;
  let fixture: ComponentFixture<PlanoFormComponent>;

  let planoServiceMock: any;
  let routerMock: any;
  let routeMock: any;

  beforeEach(async () => {
    planoServiceMock = {
      getPlano: jasmine.createSpy('getPlano').and.returnValue(
        of({
          id: 1,
          nome: 'Plano Safira',
          codigo_registro_ans: 'ANS-123456'
        })
      ),
      createPlano: jasmine.createSpy('createPlano').and.returnValue(of({})),
      updatePlano: jasmine.createSpy('updatePlano').and.returnValue(of({}))
    };

    routerMock = {
      navigate: jasmine.createSpy('navigate')
    };

    routeMock = {
      snapshot: { paramMap: { get: () => null } }
    };

    await TestBed.configureTestingModule({
      declarations: [PlanoFormComponent],
      imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatIconModule,
        MatCardModule,
        MatSelectModule,
        MatDatepickerModule,
        MatNativeDateModule,
        BrowserAnimationsModule
      ],
      providers: [
        { provide: PlanoService, useValue: planoServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: ActivatedRoute, useValue: routeMock },
        { provide: ToastrService, useValue: { success: () => {}, error: () => {}, info: () => {}, warning: () => {} }}
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PlanoFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve iniciar com o formulário inválido', () => {
    expect(component.form.valid).toBeFalse();
  });

  it('deve continuar inválido se preencher só o nome e faltar código ANS', () => {
    component.form.get('nome')?.setValue('Plano Teste');
    expect(component.form.valid).toBeFalse();
  });

  it('não deve chamar createPlano ao enviar form inválido', () => {
    component.onSubmit();
    expect(planoServiceMock.createPlano).not.toHaveBeenCalled();
  });

  it('deve chamar createPlano ao enviar formulário válido em modo criação', () => {
    component.form.patchValue({
      nome: 'Plano Bronze',
      codigo_registro_ans: '111111'
    });

    expect(component.form.valid).toBeTrue();

    component.onSubmit();

    expect(planoServiceMock.createPlano).toHaveBeenCalledWith({
      nome: 'Plano Bronze',
      codigo_registro_ans: 'ANS-111111'
    });
    expect(routerMock.navigate).toHaveBeenCalledWith(['/planos']);
  });

  it('deve carregar plano existente ao entrar em modo edição', () => {
    routeMock.snapshot.paramMap.get = () => '1';

    fixture = TestBed.createComponent(PlanoFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(planoServiceMock.getPlano).toHaveBeenCalledWith(1);
    expect(component.form.value.nome).toBe('Plano Safira');
    expect(component.form.value.codigo_registro_ans).toBe('123456');
  });

  it('deve chamar updatePlano ao enviar formulário válido em edição', () => {
    routeMock.snapshot.paramMap = convertToParamMap({ id: '1' });

    planoServiceMock.getPlano.and.returnValue(of({
      id: 1,
      nome: 'Plano Original',
      codigo_registro_ans: 'ANS-123456'
    }));

    fixture = TestBed.createComponent(PlanoFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      component.form.patchValue({
        nome: 'Plano Safira Plus',
        codigo_registro_ans: '999999'
      });

      expect(component.form.valid).toBeTrue();

      component.onSubmit();

      expect(planoServiceMock.updatePlano).toHaveBeenCalledWith(1, {
        nome: 'Plano Safira Plus',
        codigo_registro_ans: 'ANS-999999'
      });

      expect(routerMock.navigate).toHaveBeenCalledWith(['/planos']);
    });
  });

});
