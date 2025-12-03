import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BeneficiariosListaComponent } from './beneficiarios-lista/beneficiarios-lista';
import { BeneficiarioFormComponent } from './beneficiario-form/beneficiario-form';

const routes: Routes = [
  { path: '', component: BeneficiariosListaComponent },
  { path: 'novo', component: BeneficiarioFormComponent },
  { path: 'editar/:id', component: BeneficiarioFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BeneficiariosRoutingModule { }
