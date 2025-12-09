import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Plano } from '../planos/planos.service';

export interface Beneficiario {
  id: number;
  nome_completo: string;
  cpf: string;
  data_nascimento: string;
  status: 'ATIVO' | 'INATIVO';
  planoId: number;
  data_cadastro: string;
  plano?: Plano;
}

@Injectable({
  providedIn: 'root'
})
export class BeneficiarioService {
  private readonly API_URL = 'http://localhost:3000/beneficiarios';

  constructor(private http: HttpClient) {}

  getBeneficiarios(params?: any): Observable<Beneficiario[]> {
    let httpParams = new HttpParams();

    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }

    return this.http.get<Beneficiario[]>(`${this.API_URL}?_expand=plano`, { params: httpParams });
  }

  getBeneficiario(id: number): Observable<Beneficiario> {
    return this.http.get<Beneficiario>(`${this.API_URL}/${id}`);
  }

  createBeneficiario(beneficiario: Beneficiario): Observable<Beneficiario> {
    return this.http.post<Beneficiario>(this.API_URL, beneficiario);
  }

  updateBeneficiario(id: number, beneficiario: Beneficiario): Observable<Beneficiario> {
    return this.http.put<Beneficiario>(`${this.API_URL}/${id}`, beneficiario);
  }

  deleteBeneficiario(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}
