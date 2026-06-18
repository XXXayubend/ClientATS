import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OffreService } from '../../services/offre.service';
import { Offre } from '../../models/offre.model';

@Component({
  selector: 'app-offre-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './offre-list.component.html',
  styleUrls: ['./offre-list.component.css']
})
export class OffreListComponent{
  offres: Offre[] = [];
  showList = false;
  isLoading = false;

  constructor(private offreService: OffreService) {}


  chargerOffres(): void {
    this.isLoading = true;
    this.offreService.getAllOffres().subscribe({
      next: (data) => {
        this.offres = data;
        this.showList = true;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur GET :', err);
        alert('Erreur lors du chargement des offres');
        this.isLoading = false;
        this.showList = false;
      }
    });
  }
}