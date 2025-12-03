import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PlanosListaComponent } from './planos-lista/planos-lista';
import { PlanoFormComponent } from './plano-form/plano-form';

const routes: Routes = [
  { path: '', component: PlanosListaComponent },
  { path: 'novo', component: PlanoFormComponent },
  { path: 'editar/:id', component: PlanoFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PlanosRoutingModule { }
