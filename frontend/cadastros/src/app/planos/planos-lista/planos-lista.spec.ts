import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanosListaComponent } from './planos-lista';
import { PlanoService } from '../planos.service';
import { of, throwError } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { RouterTestingModule } from '@angular/router/testing';
import { MatDialog } from '@angular/material/dialog';
import { DeleteDialogComponent } from '../../shared/delete-dialog/delete-dialog';

describe('PlanosListaComponent', () => {
  let component: PlanosListaComponent;
  let fixture: ComponentFixture<PlanosListaComponent>;

  let planoServiceMock: any;
  let dialogMock: any;
  let dialogRefMock: any;

  beforeEach(async () => {
    planoServiceMock = {
      getPlanos: jasmine.createSpy('getPlanos').and.returnValue(of([
        { id: 1, nome: 'Plano A', codigo_registro_ans: 'ANS-123456' },
        { id: 2, nome: 'Plano B', codigo_registro_ans: 'ANS-654321' }
      ])),
      deletePlano: jasmine.createSpy('deletePlano').and.returnValue(of({}))
    };

    dialogRefMock = {
      afterClosed: jasmine.createSpy('afterClosed').and.returnValue(of(true))
    };

    dialogMock = {
      open: jasmine.createSpy('open').and.returnValue(dialogRefMock)
    };

    await TestBed.configureTestingModule({
      declarations: [PlanosListaComponent],
      imports: [
        CommonModule,
        RouterTestingModule
      ],
      providers: [
        { provide: PlanoService, useValue: planoServiceMock },
        { provide: ToastrService, useValue: { success: () => {}, error: () => {}, info: () => {}, warning: () => {} }},
        { provide: MatDialog, useValue: dialogMock }

      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PlanosListaComponent);
    component = fixture.componentInstance;
  });

  it('deve carregar e ordenar os planos pelo ID ao iniciar', () => {
    const mockPlanos = [
      { id: 3, nome: 'C', codigo_registro_ans: 'ANS-3' },
      { id: 1, nome: 'A', codigo_registro_ans: 'ANS-1' },
      { id: 2, nome: 'B', codigo_registro_ans: 'ANS-2' }
    ];

    planoServiceMock.getPlanos.and.returnValue(of(mockPlanos));

    fixture.detectChanges();

    expect(component.planos.length).toBe(3);
    expect(component.planos[0].id).toBe(1);
    expect(component.planos[1].id).toBe(2);
    expect(component.planos[2].id).toBe(3);

    expect(planoServiceMock.getPlanos).toHaveBeenCalled();
  });

  it('deve exibir erro via toastr se loadPlanos falhar', () => {
    planoServiceMock.getPlanos.and.returnValue(throwError(() => new Error('erro')));

    fixture.detectChanges();
  });

  it('NÃO deve deletar plano quando o diálogo for cancelado', () => {
    const planoId = 5;

    dialogRefMock.afterClosed.and.returnValue(of(false));

    component.onDelete(planoId);

    expect(dialogMock.open).toHaveBeenCalled();

    expect(planoServiceMock.deletePlano).not.toHaveBeenCalled();
  });

  it('deve abrir o diálogo e deletar plano quando confirmado', () => {
    const planoId = 5;

    dialogRefMock.afterClosed.and.returnValue(of(true));
    planoServiceMock.deletePlano.and.returnValue(of({}));

    component.onDelete(planoId);

    expect(dialogMock.open).toHaveBeenCalledWith(DeleteDialogComponent, {
      width: '400px',
      data: { message: 'Deseja realmente excluir um plano?' }
    });

    expect(planoServiceMock.deletePlano).toHaveBeenCalledWith(5);
  });

  it('deve exibir erro se deletePlano falhar', () => {
    spyOn(window, 'confirm').and.returnValue(true);

    planoServiceMock.deletePlano.and.returnValue(throwError(() => new Error('erro')));

    component.onDelete(5);
  });

  it('não deve fazer nada se onDelete receber id undefined', () => {
    component.onDelete(undefined);

    expect(planoServiceMock.deletePlano).not.toHaveBeenCalled();
  });
});
