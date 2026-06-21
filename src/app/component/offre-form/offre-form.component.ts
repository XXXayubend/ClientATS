import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { OffreService } from '../../services/offre.service';
import { Offre } from '../../models/offre.model';

@Component({
  selector: 'app-offre-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './offre-form.component.html',
  styleUrls: ['./offre-form.component.css']
})
export class OffreFormComponent {
  offre: Offre = { 
    id: 0, 
    titre: '', 
    competences: '' 
  };
  
  isSubmitting: boolean = false;
  submitError: string = '';

  constructor(
    private offreService: OffreService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.submitError = '';
    this.isSubmitting = true;
    
    const cleanedOffre = {
      ...this.offre,
      titre: this.offre.titre.trim(),
      competances: this.offre.competences.trim()
    };
    
    this.offreService.createOffre(cleanedOffre).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/offres']);
      },
      error: (error: any) => {
        this.isSubmitting = false;
        alert('offre creat with success')
        this.submitError = error.message || 'Erreur lors de la création de l\'offre';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
}