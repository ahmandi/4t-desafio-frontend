import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-not-found',
  standalone: false,
  template: `
    <div class="not-found-container">
      <div class="spinner-wrapper">
        <mat-spinner diameter="40"></mat-spinner>
        <p>Página não encontrada</p>
        <p>Redirecionando...</p>
      </div>
    </div>
  `,
  styles: [`
    .not-found-container {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: calc(100vh - 64px);
      background: linear-gradient(135deg, #1a2332 0%, #2d3e50 100%);
    }

    .spinner-wrapper {
      text-align: center;

      p {
        color: rgba(255, 255, 255, 0.8);
        margin-top: 20px;
        font-size: 16px;
      }
    }
  `]
})
export class NotFound implements OnInit {

  constructor(
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.toastr.error(
      'Você será redirecionado para a página inicial.',
      '404 - Página não encontrada',
      {
        timeOut: 3000,
        progressBar: true,
        closeButton: true,
        positionClass: 'toast-top-center'
      }
    );

    setTimeout(() => {
      this.router.navigate(['/']);
    }, 1500);
  }
}
