import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserDetail } from './user-detail';

// File di test generato in automatico da Angular per il componente UserDetail
describe('UserDetail', () => {
  let component: UserDetail;
  let fixture: ComponentFixture<UserDetail>;

  // Prepara l'ambiente di test e crea il componente prima di ogni verifica
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(UserDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // Controlla che il componente venga creato correttamente senza errori
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});