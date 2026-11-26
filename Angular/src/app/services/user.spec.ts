import { TestBed } from '@angular/core/testing';
import { User } from './user';

// File di test generato in automatico da Angular per il servizio User
describe('User', () => {
  let service: User;

  // Inietta il servizio prima di ogni test
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(User);
  });

  // Controlla che il servizio venga creato senza errori
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});