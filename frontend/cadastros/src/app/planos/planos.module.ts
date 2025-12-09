import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { PlanosRoutingModule } from './planos-routing.module';
import { PlanosListaComponent } from './planos-lista/planos-lista';
import { PlanoFormComponent } from './plano-form/plano-form';

import { SharedModule } from '../shared/shared.module';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';


@NgModule({
  declarations: [
    PlanosListaComponent,
    PlanoFormComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PlanosRoutingModule,
    SharedModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
  ]
})
export class PlanosModule { }
