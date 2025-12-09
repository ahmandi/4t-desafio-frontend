import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PlanoService, Plano } from '../planos.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-plano-form',
  standalone: false,
  templateUrl: './plano-form.html',
  styleUrl: './plano-form.scss',
})
export class PlanoFormComponent implements OnInit {
  form!: FormGroup;
  isEditing = false;
  planoId?: number;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private planoService: PlanoService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      codigo_registro_ans: [
        '',
        [
          Validators.required,
          Validators.pattern(/^\d{6}$/)
        ]
      ]
    });
  }

  private checkEditMode(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.isEditing = true;
      this.planoId = Number(idParam);
      this.loadPlano(this.planoId);
    }
  }

  private loadPlano(id: number): void {
    this.loading = true;

    this.planoService.getPlano(id).subscribe({
      next: (plano) => {
        const codigoSemPrefixo = (plano.codigo_registro_ans || '').replace('ANS-', '');

        this.form.patchValue({
          nome: plano.nome,
          codigo_registro_ans: codigoSemPrefixo
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar plano', err);
        this.toastr.error('Não foi possível carregar o plano.');
        this.loading = false;
        this.router.navigate(['/planos']);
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
    const payload: Plano = {
      ...formValue,
      codigo_registro_ans: `ANS-${formValue.codigo_registro_ans}`
    };

    if (this.isEditing && this.planoId != null) {
      this.planoService.updatePlano(this.planoId, payload).subscribe({
        next: () => {
          this.toastr.success('Plano atualizado com sucesso!');
          this.router.navigate(['/planos']);
        },
        error: (err) => {
          console.error('Erro ao atualizar plano', err);
          this.toastr.error('Erro ao atualizar plano.');
          this.loading = false;
        }
      });
    } else {
      this.planoService.createPlano(payload).subscribe({
        next: () => {
          this.toastr.success('Plano criado com sucesso!');
          this.router.navigate(['/planos']);
        },
        error: (err) => {
          console.error('Erro ao criar plano', err);
          this.toastr.error('Erro ao criar plano.');
          this.loading = false;
        }
      });
    }
  }

  allowDigits(event: KeyboardEvent) {
    const char = event.key;
    if (!/^\d$/.test(char)) {
      event.preventDefault();
    }
  }

}
