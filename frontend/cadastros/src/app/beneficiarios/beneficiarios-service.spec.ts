import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { BeneficiarioService, Beneficiario } from './beneficiarios.service';

describe('BeneficiarioService', () => {
  let service: BeneficiarioService;
  let httpMock: HttpTestingController;

  const API = 'http://localhost:3000/beneficiarios';

  const mockBeneficiario: Beneficiario = {
    id: 1,
    nome_completo: 'José da Silva',
    cpf: '12345678901',
    data_nascimento: '1985-05-12',
    status: 'ATIVO',
    planoId: 2,
    data_cadastro: '2023-02-01T10:00:00Z',
    plano: {
      id: 2,
      nome: 'Plano Safira',
      codigo_registro_ans: 'ANS-123456'
    }
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [BeneficiarioService]
    });

    service = TestBed.inject(BeneficiarioService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('getBeneficiarios() deve chamar GET com _expand=plano', () => {
    const params = { status: 'ATIVO' };

    service.getBeneficiarios(params).subscribe((data) => {
      expect(data.length).toBe(1);
      expect(data[0]).toEqual(mockBeneficiario);
    });

    const req = httpMock.expectOne(
      request => request.method === 'GET' &&
                 request.url === `${API}?_expand=plano` &&
                 request.params.get('status') === 'ATIVO'
    );

    expect(req.request.url).toBe(`${API}?_expand=plano`);
    expect(req.request.params.get('status')).toBe('ATIVO');

    req.flush([mockBeneficiario]);
  });

  it('getBeneficiarios() sem parâmetros deve chamar GET apenas com _expand=plano', () => {
    service.getBeneficiarios().subscribe((data) => {
      expect(data.length).toBe(1);
      expect(data[0]).toEqual(mockBeneficiario);
    });

    const req = httpMock.expectOne(
      request => request.method === 'GET' &&
                request.url === `${API}?_expand=plano` &&
                !request.params.has('status')
    );

    expect(req.request.url).toBe(`${API}?_expand=plano`);
    expect(req.request.params.keys().length).toBe(0);

    req.flush([mockBeneficiario]);
  });

  it('getBeneficiario() deve chamar GET /id', () => {
    service.getBeneficiario(1).subscribe((data) => {
      expect(data).toEqual(mockBeneficiario);
    });

    const req = httpMock.expectOne(`${API}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockBeneficiario);
  });

  it('createBeneficiario() deve chamar POST com payload correto', () => {
    service.createBeneficiario(mockBeneficiario).subscribe((data) => {
      expect(data).toEqual(mockBeneficiario);
    });

    const req = httpMock.expectOne(API);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockBeneficiario);
    req.flush(mockBeneficiario);
  });

  it('updateBeneficiario() deve chamar PUT com payload correto e ID na URL', () => {
    service.updateBeneficiario(1, mockBeneficiario).subscribe((data) => {
      expect(data).toEqual(mockBeneficiario);
    });

    const req = httpMock.expectOne(`${API}/1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(mockBeneficiario);
    req.flush(mockBeneficiario);
  });

  it('deleteBeneficiario() deve chamar DELETE /id', () => {
    service.deleteBeneficiario(1).subscribe((data) => {
      expect(data).toEqual({});
    });

    const req = httpMock.expectOne(`${API}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });
});
