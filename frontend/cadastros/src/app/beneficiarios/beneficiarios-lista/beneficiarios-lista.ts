import { Component } from '@angular/core';
import { Beneficiario, BeneficiarioService } from '../beneficiarios.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-beneficiarios-lista',
  standalone: false,
  templateUrl: './beneficiarios-lista.html',
  styleUrl: './beneficiarios-lista.scss',
})
export class BeneficiariosListaComponent {
  beneficiarios: Beneficiario[] = [];
  loading = false;
  selectedStatus: string = '';

  constructor(
    private beneficiarioService: BeneficiarioService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadBeneficiarios();
    this.statusFilter();
  }

  loadBeneficiarios(): void {
    this.loading = true;

    this.beneficiarioService.getBeneficiarios().subscribe({
      next: (beneficiarios: Beneficiario[]) => {
        this.beneficiarios = [...beneficiarios].sort((a, b) =>
          a.nome_completo.localeCompare(b.nome_completo)
        );
      },
      error: (err) => {
        console.error('Erro ao carregar beneficiários', err);
        this.toastr.error('Não foi possível carregar os beneficiários.');
      },
      complete: () => {
        this.loading = false;
      },
    });
  }

  onStatusChange(status: string): void {
    this.selectedStatus = status;
    this.statusFilter();
  }

  statusFilter(): void {
    if (!this.selectedStatus) {
      this.loadBeneficiarios();
      return;
    }

    this.beneficiarios = this.beneficiarios.filter(
      b => b.status === this.selectedStatus
    );
  }

  onDelete(id?: number): void {
    if (id == null) return;

    if (!confirm('Este beneficiário será deletado. Deseja continuar?')) {
      return;
    }

    this.beneficiarioService.deleteBeneficiario(id).subscribe({
      next: () => {
        this.loadBeneficiarios();
      },
      error: err => {
        console.error('Erro ao excluir beneficiário', err);
        this.toastr.error('Erro ao excluir beneficiário.');
      }
    });
  }

}
