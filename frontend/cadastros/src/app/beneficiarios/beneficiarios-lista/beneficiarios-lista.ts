import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Beneficiario, BeneficiarioService } from '../beneficiarios.service';
import { Plano, PlanoService } from '../../planos/planos.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { DeleteDialogComponent } from '../../shared/delete-dialog/delete-dialog';

@Component({
  selector: 'app-beneficiarios-lista',
  standalone: false,
  templateUrl: './beneficiarios-lista.html',
  styleUrl: './beneficiarios-lista.scss',
})
export class BeneficiariosListaComponent {
  beneficiarios: Beneficiario[] = [];
  planos: Plano[] = [];
  loading = false;

  filtrosForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private beneficiarioService: BeneficiarioService,
    private planoService: PlanoService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.initFiltrosForm();
    this.loadPlanos();
    this.loadBeneficiarios();
  }

  private initFiltrosForm(): void {
    this.filtrosForm = this.fb.group({
      status: [''],
      planoId: ['']
    });

    this.filtrosForm.valueChanges.subscribe(() => {
      this.loadBeneficiarios();
    });
  }

  loadPlanos(): void {
    this.planoService.getPlanos().subscribe({
      next: (planos: Plano[]) => {
        this.planos = planos.sort((a, b) => a.nome.localeCompare(b.nome));
      },
      error: (err) => {
        console.error('Erro ao carregar planos', err);
      }
    });
  }

  loadBeneficiarios(): void {
    this.loading = true;

    const { status, planoId } = this.filtrosForm.value;

    const params: any = {};

    if (status) {
      params.status = status;
    }

    if (planoId) {
      params.planoId = planoId;
    }

    this.beneficiarioService.getBeneficiarios(params).subscribe({
      next: (beneficiarios: Beneficiario[]) => {
        this.beneficiarios = [...beneficiarios].sort((a, b) => a.id - b.id);
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar beneficiários', err);
        this.toastr.error('Não foi possível carregar os beneficiários.');
        this.loading = false;
      }
    });
  }

  onDelete(id?: number): void {
    if (id == null) return;

    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      width: '400px',
      data: { message: 'Deseja realmente excluir um beneficiário?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
      this.beneficiarioService.deleteBeneficiario(id).subscribe({
        next: () => {
          this.toastr.success('Beneficiário excluído com sucesso!');
          this.loadBeneficiarios();
        },
        error: (err) => {
          console.error('Erro ao excluir beneficiário', err);
          this.toastr.error('Erro ao excluir beneficiário.');
        }
        });
      }
    });
  }

  formatCpf(cpf: string): string {
    if (!cpf) return '';
    const v = cpf.replace(/\D/g, '');
    return v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }

}
