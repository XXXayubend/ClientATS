import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CandidatService } from '../../services/candidat.service';
import { Candidat } from '../../models/candidat.model';

@Component({
  selector: 'app-candidat-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './candidat-list.component.html',
  styleUrls: ['./candidat-list.component.css']
})
export class CandidatListComponent{
  candidats: Candidat[] = [];
  showList = false;
  isLoading = false;

  constructor(private candidatService: CandidatService) {}

  loadCandidats(): void {
    this.isLoading = true;
    this.candidatService.getAllCandidats().subscribe({
      next: (data) => {
        this.candidats = data;
        this.showList = true;      // ← affiche la table
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur GET :', err);
        alert('Erreur lors du chargement des candidats');
        this.isLoading = false;
        this.showList = false;  
      }
    });
  }


  visualiserCV(id: number) {
    if (!id || isNaN(id)) {
      alert('Erreur : ID du candidat invalide');
      return;
    }

    this.candidatService.downloadCV(id).subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        window.open(url, '_blank');
        window.URL.revokeObjectURL(url);
      },
      error: () => {
        alert('Impossible de visualiser le CV');
      }
    });
  }

  telechargerCV(id: number) {
    if (!id || isNaN(id)) {
      alert('Erreur : ID du candidat invalide');
      return;
    }

    this.candidatService.downloadCV(id).subscribe({
      next: (blob: Blob) => {
        const candidat = this.candidats.find(c => c.id === id);
        const fileName = candidat?.cvFileName || `cv_candidat_${id}.pdf`;

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: () => {
        alert('Impossible de télécharger le CV');
      }
    });
  }

  evaluateWithAI(candidatId: number) {
    if (candidatId && !isNaN(candidatId)) {
      window.location.href = `/score/${candidatId}`;
    } else {
      alert('ID du candidat invalide');
    }
  }
}