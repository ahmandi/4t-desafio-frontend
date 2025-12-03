import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BeneficiariosRoutingModule } from './beneficiarios-routing.module';
import { BeneficiariosListaComponent } from './beneficiarios-lista/beneficiarios-lista';
import { BeneficiarioFormComponent } from './beneficiario-form/beneficiario-form';


@NgModule({
  declarations: [
    BeneficiariosListaComponent,
    BeneficiarioFormComponent
  ],
  imports: [
    CommonModule,
    BeneficiariosRoutingModule
  ]
})
export class BeneficiariosModule { }
