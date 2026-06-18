/**
 * employee.service.spec.ts — Employee Service Unit Tests
 */
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EmployeeService } from './employee.service';
import { API_BASE_URL_TOKEN } from '../../../core/tokens/injection.tokens';

describe('EmployeeService', () => {
  let service: EmployeeService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [{ provide: API_BASE_URL_TOKEN, useValue: 'http://localhost:3000' }],
    });
    service = TestBed.inject(EmployeeService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should fetch all employees', () => {
    const mock = [{ id: '1', firstName: 'John', lastName: 'Doe' }];
    service.getAll().subscribe((data) => expect(data.length).toBe(1));
    http.expectOne('http://localhost:3000/employees').flush(mock);
  });

  it('should filter employees on search', () => {
    const mock = [
      { id: '1', firstName: 'Alice', lastName: 'A', email: 'a@test.com', employeeCode: 'E1' },
      { id: '2', firstName: 'Bob', lastName: 'B', email: 'b@test.com', employeeCode: 'E2' },
    ];
    service.search('alice').subscribe((data) => {
      expect(data.length).toBe(1);
      expect(data[0].firstName).toBe('Alice');
    });
    http.expectOne('http://localhost:3000/employees').flush(mock);
  });
});
