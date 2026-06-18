import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AiEvaluationService } from '../../services/ai.services';
import { CandidatService } from '../../services/candidat.service';
import { OffreService } from '../../services/offre.service';
import { Candidat } from '../../models/candidat.model';
import { Offre } from '../../models/offre.model';
import { ScoreResponse} from '../../models/ai.model';

@Component({
  selector: 'app-score-candidat',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './score-candidat.component.html',
  styleUrls: ['./score-candidat.component.css']
})
export class ScoreCandidatComponent implements OnInit {

  candidatId!: number;
  candidat: Candidat | null = null;
  offres: Offre[] = [];
  selectedOffreId: number | null = null;

  isLoading = false;
  errorMessage = '';
  scoreResult: ScoreResponse | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private aiService: AiEvaluationService,
    private candidatService: CandidatService,
    private offreService: OffreService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      if (isNaN(id) || id <= 0) {
        this.errorMessage = 'ID du candidat invalide. Redirection vers la liste...';
        setTimeout(() => this.router.navigate(['/candidats']), 3000);
        return;
      }
      this.candidatId = id;
      this.loadCandidat();
      this.loadOffres();
    });
  }

  loadCandidat(): void {
    this.candidatService.getCandidatById(this.candidatId).subscribe({
      next: (data) => {
        this.candidat = data;
      },
      error: (err) => {
        console.error('Erreur chargement candidat', err);
        this.errorMessage = 'Impossible de charger les informations du candidat.';
      }
    });
  }

  loadOffres(): void {
    this.offreService.getAllOffres().subscribe({
      next: (data) => {
        this.offres = data;
      },
      error: (err) => {
        console.error('Erreur chargement offres', err);
        this.errorMessage = 'Impossible de charger la liste des offres.';
      }
    });
  }

  evaluateMatch(): void {
    if (!this.selectedOffreId) {
      this.errorMessage = 'Veuillez sélectionner une offre.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.scoreResult = null;

    this.aiService.evaluateMatch(this.candidatId, this.selectedOffreId).subscribe({
      next: (result) => {
        this.scoreResult = result;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        let message = 'Erreur lors de l’évaluation IA.';
        if (err.error) {
          if (typeof err.error === 'string') {
            message = err.error;
          } else if (err.error.message) {
            message = err.error.message;
          }
        }
        this.errorMessage = message;
      }
    });
  }

  getScoreClass(score: number): String {
    if (score >= 80) return 'excellent';
    if (score >= 60) return 'good';
    if (score >= 40) return 'average';
    return 'low';
  }
  goBack(): void {
    this.router.navigate(['/candidats']);
  }
}