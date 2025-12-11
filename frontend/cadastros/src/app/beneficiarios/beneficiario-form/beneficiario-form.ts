import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BeneficiarioService, Beneficiario } from '../beneficiarios.service';
import { PlanoService, Plano } from '../../planos/planos.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-beneficiario-form',
  standalone: false,
  templateUrl: './beneficiario-form.html',
  styleUrl: './beneficiario-form.scss',
})
export class BeneficiarioFormComponent implements OnInit {
  form!: FormGroup;
  planos: Plano[] = [];

  isEditing = false;
  beneficiarioId?: number;
  loading = false;

  maxDate = new Date().toISOString().split('T')[0];
  maxDateObj = new Date();

  constructor(
    private fb: FormBuilder,
    private beneficiarioService: BeneficiarioService,
    private planoService: PlanoService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadPlanos();
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group({
      nome_completo: ['', [Validators.required]],
      cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11), this.cpfValidator()]],
      data_nascimento: ['', [Validators.required]],
      planoId: ['', [Validators.required]],
      status: ['ATIVO', [Validators.required]],
      data_cadastro: ['']
    });
  }

  private checkEditMode(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.isEditing = true;
      this.beneficiarioId = Number(idParam);
      this.loadBeneficiario(this.beneficiarioId);
    }
  }

  loadPlanos(): void {
    this.planoService.getPlanos().subscribe({
      next: (planos) => {
        this.planos = [...planos].sort((a, b) => a.nome.localeCompare(b.nome));
      },
      error: (err) => {
        console.error('Erro ao carregar planos', err);
        this.toastr.error('Erro ao carregar planos.');
      }
    });
  }

  private loadBeneficiario(id: number): void {
    this.loading = true;

    this.beneficiarioService.getBeneficiario(id).subscribe({
      next: (beneficiario) => {
        this.form.patchValue({
          nome_completo: beneficiario.nome_completo,
          cpf: beneficiario.cpf,
          data_nascimento: new Date(beneficiario.data_nascimento),
          planoId: beneficiario.planoId,
          status: beneficiario.status,
          data_cadastro: beneficiario.data_cadastro
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar beneficiário', err);
        this.toastr.error('Não foi possível carregar o beneficiário.');
        this.loading = false;
        this.router.navigate(['/beneficiarios']);
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toastr.warning('Por favor, preencha todos os campos corretamente.');
      return;
    }

    this.loading = true;
    const formValue = this.form.value;

    const dataNascimento = formValue.data_nascimento instanceof Date
      ? formValue.data_nascimento.toISOString().split('T')[0]
      : formValue.data_nascimento;

    const payload: Beneficiario = {
      ...formValue,
      data_nascimento: dataNascimento,
      data_cadastro: this.isEditing
        ? formValue.data_cadastro
        : new Date().toISOString().split('T')[0]
    };

    if (this.isEditing && this.beneficiarioId != null) {
      this.beneficiarioService.updateBeneficiario(this.beneficiarioId, payload).subscribe({
        next: () => {
          this.toastr.success('Beneficiário atualizado com sucesso!');
          this.router.navigate(['/beneficiarios']);
        },
        error: (err) => {
          console.error('Erro ao atualizar beneficiário', err);
          this.toastr.error('Erro ao atualizar beneficiário.');
          this.loading = false;
        }
      });
    } else {
      this.beneficiarioService.createBeneficiario(payload).subscribe({
        next: () => {
          this.toastr.success('Beneficiário criado com sucesso!');
          this.router.navigate(['/beneficiarios']);
        },
        error: (err) => {
          console.error('Erro ao criar beneficiário', err);
          this.toastr.error('Erro ao criar beneficiário.');
          this.loading = false;
        }
      });
    }
  }

  private cpfValidator() {
    return (control: AbstractControl) => {
      const value = (control.value || '').replace(/\D/g, '');

      if (value.length !== 11) return { cpf: true };

      if (/^(\d)\1+$/.test(value)) return { cpf: true };

      let soma = 0;
      for (let i = 0; i < 9; i++) soma += parseInt(value[i]) * (10 - i);
      let digito1 = (soma * 10) % 11;
      if (digito1 === 10) digito1 = 0;
      if (digito1 !== parseInt(value[9])) return { cpf: true };

      soma = 0;
      for (let i = 0; i < 10; i++) soma += parseInt(value[i]) * (11 - i);
      let digito2 = (soma * 10) % 11;
      if (digito2 === 10) digito2 = 0;
      if (digito2 !== parseInt(value[10])) return { cpf: true };

      return null;
    };
  }

  onMask(event: any) {
    let v = event.target.value.replace(/\D/g, '');

    if (v.length > 2) v = v.replace(/(\d{2})/, '$1/');
    if (v.length > 5) v = v.replace(/(\d{2})\/(\d{2})/, '$1/$2/');
    if (v.length > 10) v = v.slice(0, 10);

    event.target.value = v;

    if (v.length === 10) {
      const [dia, mes, ano] = v.split('/').map(Number);
      const parsed = new Date(ano, mes - 1, dia);

      if (!isNaN(parsed.getTime())) {
        this.form.get('data_nascimento')?.setValue(parsed);
      }
    }
  }


}
