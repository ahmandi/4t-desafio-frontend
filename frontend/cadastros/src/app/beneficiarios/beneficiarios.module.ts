import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { BeneficiariosRoutingModule } from './beneficiarios-routing.module';
import { BeneficiariosListaComponent } from './beneficiarios-lista/beneficiarios-lista';
import { BeneficiarioFormComponent } from './beneficiario-form/beneficiario-form';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    BeneficiariosListaComponent,
    BeneficiarioFormComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    ReactiveFormsModule,
    BeneficiariosRoutingModule,
  ]
})
export class BeneficiariosModule { }
