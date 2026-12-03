import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-detail.html'
})
export class UserDetailComponent implements OnInit {
  // Inietta i servizi per leggere l'URL, navigare tra le pagine e chiamare le API degli utenti
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  userService = inject(UserService);

  currentId: number = 1;

  ngOnInit(): void {
    // Ascolta i cambi del parametro ':id' nell'URL (es. quando clicco Precedente o Successivo)
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.currentId = +idParam; // Converte l'id da stringa a numero
        this.userService.loadUserById(this.currentId); // Carica i dati dell'utente dal service
      }
    });
  }

  // Torna all'utente precedente (solo se l'id è maggiore di 1)
  prev(): void {
    if (this.currentId > 1) {
      this.router.navigate(['/users', this.currentId - 1]);
    }
  }

  // Passa all'utente successivo cambiando l'URL
  next(): void {
    this.router.navigate(['/users', this.currentId + 1]);
  }
}