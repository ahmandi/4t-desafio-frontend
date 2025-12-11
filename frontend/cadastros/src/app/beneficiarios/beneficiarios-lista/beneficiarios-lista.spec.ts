import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BeneficiariosListaComponent } from './beneficiarios-lista';
import { BeneficiarioService } from '../beneficiarios.service';
import { PlanoService } from '../../planos/planos.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from "@angular/material/select";
import { SharedModule } from '../../shared/shared.module';
import { RouterTestingModule } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { DeleteDialogComponent } from '../../shared/delete-dialog/delete-dialog';

describe('BeneficiariosListaComponent', () => {
  let component: BeneficiariosListaComponent;
  let fixture: ComponentFixture<BeneficiariosListaComponent>;

  let beneficiarioServiceMock: any;
  let planoServiceMock: any;
  let dialogMock: any;
  let dialogRefMock: any;

  const mockLista = [
    { id: 2, nome_completo: 'Maria', planoId: 1 },
    { id: 1, nome_completo: 'João', planoId: 2 }
  ];

  beforeEach(async () => {
    beneficiarioServiceMock = {
      getBeneficiarios: jasmine.createSpy('getBeneficiarios')
        .and.returnValue(of(mockLista)),
      deleteBeneficiario: jasmine.createSpy('deleteBeneficiario')
        .and.returnValue(of({}))
    };

    planoServiceMock = {
      getPlanos: jasmine.createSpy('getPlanos')
        .and.returnValue(of([]))
    };

    dialogRefMock = {
      afterClosed: jasmine.createSpy('afterClosed').and.returnValue(of(true))
    };

    dialogMock = {
      open: jasmine.createSpy('open').and.returnValue(dialogRefMock)
    };

    await TestBed.configureTestingModule({
      imports: [
        MatFormFieldModule,
        MatSelectModule,
        SharedModule,
        RouterTestingModule
      ],
      declarations: [BeneficiariosListaComponent],
      providers: [
        { provide: BeneficiarioService, useValue: beneficiarioServiceMock },
        { provide: PlanoService, useValue: { getPlanos: () => of([]) } },
        { provide: ToastrService, useValue: { success: () => {}, error: () => {}, info: () => {}, warning: () => {} }},
        { provide: MatDialog, useValue: dialogMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BeneficiariosListaComponent);
    component = fixture.componentInstance;

    spyOn(window, 'confirm').and.returnValue(true);

    fixture.detectChanges();
  });

  it('deve carregar a lista de beneficiários ao iniciar', () => {
    expect(beneficiarioServiceMock.getBeneficiarios).toHaveBeenCalled();
    expect(component.beneficiarios.length).toBe(2);
  });

  it('deve ordenar os beneficiários por ID ascendente', () => {
    expect(component.beneficiarios[0].id).toBe(1);
    expect(component.beneficiarios[1].id).toBe(2);
  });

  it('deve exibir erro caso getBeneficiarios() falhe', () => {
    beneficiarioServiceMock.getBeneficiarios.and.returnValue(
      throwError(() => ({ msg: 'Erro' }))
    );

    component.loadBeneficiarios();
  });

  it('deve chamar deleteBeneficiario() ao confirmar exclusão', () => {
    const beneficiarioId = 1;

    dialogRefMock.afterClosed.and.returnValue(of(true));
    beneficiarioServiceMock.deleteBeneficiario.and.returnValue(of({}));
    beneficiarioServiceMock.getBeneficiarios.and.returnValue(of([]));

    component.onDelete(beneficiarioId);

    expect(dialogMock.open).toHaveBeenCalledWith(DeleteDialogComponent, {
      width: '400px',
      data: { message: 'Deseja realmente excluir um beneficiário?' }
    });

    expect(beneficiarioServiceMock.deleteBeneficiario).toHaveBeenCalledWith(1);
  });

  it('não deve chamar deleteBeneficiario() se o usuário cancelar', () => {
    dialogRefMock.afterClosed.and.returnValue(of(false));

    component.onDelete(1);

    expect(dialogMock.open).toHaveBeenCalled();
    expect(beneficiarioServiceMock.deleteBeneficiario).not.toHaveBeenCalled();
  });

  it('deve exibir erro se deleteBeneficiario() falhar', () => {
    beneficiarioServiceMock.deleteBeneficiario.and.returnValue(
      throwError(() => ({ msg: 'Erro delete' }))
    );

    component.onDelete(1);
  });

});
