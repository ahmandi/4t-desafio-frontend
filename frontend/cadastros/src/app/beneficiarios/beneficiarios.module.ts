import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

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
    BeneficiariosRoutingModule,
    MatDatepickerModule,
    MatNativeDateModule
  ]
})
export class BeneficiariosModule { }
