import { Component } from '@angular/core';
import { Plano, PlanoService } from '../planos.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { DeleteDialogComponent } from '../../shared/delete-dialog/delete-dialog';

@Component({
  selector: 'app-planos-lista',
  standalone: false,
  templateUrl: './planos-lista.html',
  styleUrl: './planos-lista.scss',
})
export class PlanosListaComponent {
  planos: Plano[] = [];
  loading = false;
  displayedColumns: string[] = ['nome', 'codigo_registro_ans', 'acoes'];

  constructor(
    private planoService: PlanoService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadPlanos();
  }

  loadPlanos(): void {
    this.loading = true;

    this.planoService.getPlanos().subscribe({
      next: (planos: Plano[]) => {
        this.planos = [...planos].sort((a, b) => a.id - b.id);
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar planos', err);
        this.toastr.error('Não foi possível carregar os planos.');
      },
      complete: () => {
      this.loading = false;
      },
    });
  }

  onDelete(id?: number): void {
    if (!id) return;

    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      width: '400px',
      data: { message: 'Deseja realmente excluir um plano?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.planoService.deletePlano(id).subscribe({
          next: () => {
            this.toastr.success('Plano excluído com sucesso!');
            this.loadPlanos();
          },
          error: err => {
            console.error('Erro ao excluir plano', err);
            this.toastr.error('Erro ao excluir plano.');
          }
        });
      }
    });
  }
}
