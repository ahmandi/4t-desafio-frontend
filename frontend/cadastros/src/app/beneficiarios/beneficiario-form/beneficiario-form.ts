import { Component } from '@angular/core';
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
export class BeneficiarioFormComponent {
  form!: FormGroup;
  planos: Plano[] = [];

  isEditing = false;
  beneficiarioId!: number;

  loading = false;

  maxDate = new Date().toISOString().split('T')[0];

  constructor(
    private fb: FormBuilder,
    private beneficiarioService: BeneficiarioService,
    private planoService: PlanoService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {}

    ngOnInit(): void {
    this.setupForm();
    this.loadPlanos();
    this.checkEditMode();

    this.form.get('cpf')?.valueChanges.subscribe(v => {
  console.log('Valor no form:', v);
});
  }

  setupForm(): void {
    this.form = this.fb.group({
      nome_completo: ['', Validators.required],
      cpf: ['',
        [
          Validators.required,
          Validators.minLength(14),
          this.cpfValidator(),
        ]
      ],
      data_nascimento: ['', Validators.required],
      planoId: ['', Validators.required],
      status: ['ATIVO', Validators.required],
      data_cadastro: ['']
    });
  }

  checkEditMode(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.isEditing = true;
      this.beneficiarioId = Number(idParam);
      this.loadBeneficiario(this.beneficiarioId);
    }
  }

  loadPlanos(): void {
    this.planoService.getPlanos().subscribe({
      next: planos => {
        this.planos = [...planos].sort((a, b) => a.id - b.id);
      },
      error: () => {
        this.toastr.error('Erro ao carregar planos.');
      }
    });
  }

  loadBeneficiario(id: number): void {
    this.loading = true;

    this.beneficiarioService.getBeneficiario(id).subscribe({
      next: (data) => {
        this.form.patchValue(data);
      },
      error: () => {
        this.toastr.error('Erro ao carregar beneficiários.');
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: Beneficiario = this.form.value;

    if (!this.isEditing) {
      payload.data_cadastro = new Date().toISOString().split('T')[0];

      this.beneficiarioService.createBeneficiario(payload).subscribe({
        next: () => this.router.navigate(['/beneficiarios']),
        error: () => this.toastr.error('Erro ao criar beneficiário.'),
        complete: () => { this.toastr.success('Beneficiário criado com sucesso!')}
      });

      return;
    }

    this.beneficiarioService.updateBeneficiario(this.beneficiarioId, payload).subscribe({
      next: () => this.router.navigate(['/beneficiarios']),
      error: () => this.toastr.error('Erro ao editar beneficiário.')
    });
  }

  cpfValidator() {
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

}
