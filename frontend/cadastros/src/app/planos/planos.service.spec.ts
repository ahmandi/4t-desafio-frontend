import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing'; //Usando o HttpClientTestingModule a pedido do desafio, mas poderia ser usado o provideHttpClientTesting() também.
import { PlanoService, Plano } from './planos.service';

describe('PlanoService', () => {
  let service: PlanoService;
  let httpMock: HttpTestingController;
  const API_URL = 'http://localhost:3000/planos';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PlanoService]
    });
    service = TestBed.inject(PlanoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('getPlanos() deve chamar GET /planos e retornar corpo e URL corretos', () => {
    const mockData: Plano[] = [
      { id: 1, nome: 'Plano A', codigo_registro_ans: 'ANS-1000001' },
      { id: 2, nome: 'Plano B', codigo_registro_ans: 'ANS-1000002' }
    ];

    service.getPlanos().subscribe(planos => {
      expect(planos).toEqual(mockData);
    });

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('GET');
    req.flush(mockData);
  });

  it('createPlano() deve chamar POST /planos com payload correto e retornar o plano criado', () => {
    const newPlano: Plano = { id: 3, nome: 'Plano Rubi', codigo_registro_ans: 'ANS-1000003' };
    const returnedPlano: Plano = { ...newPlano };

    service.createPlano(newPlano).subscribe(plano => {
      expect(plano).toEqual(returnedPlano);
    });

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newPlano);
    req.flush(returnedPlano);
  });

  it('getPlano() deve chamar GET /planos/:id e retornar o plano correto', () => {
    const plano: Plano = { id: 1, nome: 'Plano Rubi', codigo_registro_ans: 'ANS-100003' };

    service.getPlano(1).subscribe(res => {
      expect(res).toEqual(plano);
    });

    const req = httpMock.expectOne(`${API_URL}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(plano);
  });

  it('updatePlano() deve chamar PUT /planos/:id com payload correto', () => {
    const planoAtualizado: Plano = { id: 1, nome: 'Plano Bronze Plus', codigo_registro_ans: 'ANS-100001' };

    service.updatePlano(1, planoAtualizado).subscribe(res => {
      expect(res).toEqual(planoAtualizado);
    });

    const req = httpMock.expectOne(`${API_URL}/1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(planoAtualizado);
    req.flush(planoAtualizado);
  });

  it('deletePlano() deve chamar DELETE /planos/:id', () => {
    service.deletePlano(2).subscribe(response => {
      expect(response).toBeTruthy();
    });

    const req = httpMock.expectOne(`${API_URL}/2`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ success: true });
  });
});
