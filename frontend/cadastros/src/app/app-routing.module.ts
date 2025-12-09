import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found';

const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'planos',
    loadChildren: () => import('./planos/planos.module').then(m => m.PlanosModule)
  },
  { path: 'beneficiarios',
    loadChildren: () => import('./beneficiarios/beneficiarios.module').then(m => m.BeneficiariosModule)
  },
  {
    path: '**',
    component: NotFound
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
