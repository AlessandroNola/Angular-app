import { TestBed } from '@angular/core/testing';
import { App } from './app';

// File di test generato in automatico da Angular per il componente principale App
describe('App', () => {
  // Prepara l'ambiente di test prima di ogni verifica
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  // Controlla che l'app venga creata senza errori
  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // Controlla che nella pagina ci sia il titolo iniziale dentro il tag h1
  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, Angular');
  });
});