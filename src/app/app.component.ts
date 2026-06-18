import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">ATS RH - Intelligent Scoring</a>
        <div class="navbar-nav">
          <a class="nav-link" routerLink="/offres" routerLinkActive="active">Offres d'emploi</a>
          <a class="nav-link" routerLink="/candidats" routerLinkActive="active">Candidats</a>
        </div>
      </div>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .navbar-brand { font-weight: bold; }
    .nav-link.active { font-weight: bold; border-bottom: 2px solid white; }
  `]
})
export class AppComponent { }