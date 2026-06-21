import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject, forkJoin, of, EMPTY } from 'rxjs';
import { switchMap, takeUntil, catchError, finalize } from 'rxjs/operators';

import { AiEvaluationService } from '../../services/ai.services';
import { CandidatService } from '../../services/candidat.service';
import { OffreService } from '../../services/offre.service';
import { Candidat } from '../../models/candidat.model';
import { Offre } from '../../models/offre.model';
import { ScoreResponse } from '../../models/ai.model';

@Component({
  selector: 'app-score-candidat',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './score-candidat.component.html',
  styleUrls: ['./score-candidat.component.css']
})
export class ScoreCandidatComponent implements OnInit, OnDestroy {

  candidatId!: number;
  candidat: Candidat | null = null;
  offres: Offre[] = [];
  selectedOffreId: number | null = null;

  isLoading = false;
  errorMessage = '';
  scoreResult: ScoreResponse | null = null;
  
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private aiService: AiEvaluationService,
    private candidatService: CandidatService,
    private offreService: OffreService
  ) {}

  ngOnInit(): void {
    this.route.params.pipe(
      takeUntil(this.destroy$),
      switchMap(params => {
        this.resetState();
        this.scoreResult = null;

        const id = Number(params['id']);
        if (isNaN(id) || id <= 0) {
          this.errorMessage = 'ID du candidat invalide. Redirection...';
          this.router.navigate(['/candidats']);
          return EMPTY; 
        }

        this.candidatId = id;
        this.isLoading = true;

        return forkJoin({
          candidat: this.candidatService.getCandidatById(id),
          offres: this.offreService.getAllOffres()
        }).pipe(
          takeUntil(this.destroy$),
          catchError(error => {
            this.errorMessage = 'Erreur lors du chargement des données. Veuillez réessayer.';
            this.isLoading = false;
            console.error('Erreur de chargement:', error);
            return of({ candidat: null, offres: [] });
          })
        );
      })
    ).subscribe({
      next: ({ candidat, offres }) => {
        this.candidat = candidat;
        this.offres = offres;
        this.isLoading = false;
        this.errorMessage = ''; 
      }
    });
  }

  private resetState(): void {
    this.errorMessage = '';
  }

  evaluateMatch(): void {
    if (!this.selectedOffreId) {
      this.errorMessage = 'Veuillez sélectionner une offre.';
      return;
    }

    this.errorMessage = '';
    this.scoreResult = null;
    this.isLoading = true;

    this.aiService.evaluateMatch(this.candidatId, this.selectedOffreId)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.isLoading = false),
        catchError(error => {
          this.errorMessage = 'Erreur lors du calcul du score. Veuillez réessayer.';
          console.error('Erreur évaluation:', error);
          return of(null); 
        })
      )
      .subscribe(result => {
        if (result) {
          this.scoreResult = result;
        }
      });
  }

  getScoreClass(score: number): string {
    if (score >= 80) return 'excellent';
    if (score >= 60) return 'good';
    if (score >= 40) return 'average';
    return 'low';
  }

  goBack(): void {
    this.router.navigate(['/candidats']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}