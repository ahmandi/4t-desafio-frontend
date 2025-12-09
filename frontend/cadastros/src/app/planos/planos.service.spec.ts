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
    const dummyPlanos: Plano[] = [
      { id: 1, nome: 'Plano A', codigo_registro_ans: 'ANS-0001' },
      { id: 2, nome: 'Plano B', codigo_registro_ans: 'ANS-0002' }
    ];

    service.getPlanos().subscribe(planos => {
      expect(planos.length).toBe(2);
      expect(planos).toEqual(dummyPlanos);
    });

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('GET');
    req.flush(dummyPlanos);
  });

  it('createPlano() deve chamar POST /planos com payload correto e retornar o plano criado', () => {
    const newPlano: Plano = { id: 3, nome: 'Plano Novo', codigo_registro_ans: 'ANS-1000006' };
    const returnedPlano: Plano = { ...newPlano };

    service.createPlano(newPlano).subscribe(plano => {
      expect(plano).toEqual(returnedPlano);
    });

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newPlano);
    req.flush(returnedPlano);
  });
});
