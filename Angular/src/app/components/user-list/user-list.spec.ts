import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserList } from './user-list';

// File di test generato in automatico da Angular per il componente UserList
describe('UserList', () => {
  let component: UserList;
  let fixture: ComponentFixture<UserList>;

  // Prepara l'ambiente di test e crea il componente prima di ogni verifica
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserList],
    }).compileComponents();

    fixture = TestBed.createComponent(UserList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // Verifica che il componente venga creato senza errori
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});