import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Plano {
  id?: number;
  nome: string;
  codigo_registro_ans: string;
}

@Injectable({
  providedIn: 'root'
})
export class PlanoService {
  private readonly API_URL = 'http://localhost:3000/planos';

  constructor(private http: HttpClient) { }

  getPlanos(): Observable<Plano[]> {
    return this.http.get<Plano[]>(this.API_URL);
  }

  getPlano(id: number): Observable<Plano> {
    return this.http.get<Plano>(`${this.API_URL}/${id}`);
  }

  createPlano(plano: Plano): Observable<Plano> {
    return this.http.post<Plano>(this.API_URL, plano);
  }

  updatePlano(id: number, plano: Plano): Observable<Plano> {
    return this.http.put<Plano>(`${this.API_URL}/${id}`, plano);
  }

  deletePlano(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}
