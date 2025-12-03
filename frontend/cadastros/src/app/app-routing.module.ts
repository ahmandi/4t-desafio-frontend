import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'planos',
    loadChildren: () => import('./planos/planos.module').then(m => m.PlanosModule)
  },
  { path: 'beneficiarios',
    loadChildren: () => import('./beneficiarios/beneficiarios.module').then(m => m.BeneficiariosModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
