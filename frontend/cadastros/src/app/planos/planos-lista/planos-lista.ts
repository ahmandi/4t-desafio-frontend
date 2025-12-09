import { Component } from '@angular/core';
import { Plano, PlanoService } from '../planos.service';
import { ToastrService } from 'ngx-toastr';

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
    private toastr: ToastrService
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
    if (id == null) return;

    if (!confirm('Este plano será deletado. Deseja continuar?')) {
      return;
    }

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
}
