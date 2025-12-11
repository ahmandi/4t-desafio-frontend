import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PlanosRoutingModule } from './planos-routing.module';
import { PlanosListaComponent } from './planos-lista/planos-lista';
import { PlanoFormComponent } from './plano-form/plano-form';

import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [
    PlanosListaComponent,
    PlanoFormComponent,
  ],
  imports: [
    CommonModule,
    PlanosRoutingModule,
    SharedModule,
  ]
})
export class PlanosModule { }
