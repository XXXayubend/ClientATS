import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CandidatService } from '../../services/candidat.service';
import { Candidat } from '../../models/candidat.model';

@Component({
  selector: 'app-candidat-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './candidat-form.component.html',
  styleUrls: ['./candidat-form.component.css']
})
export class CandidatFormComponent {
  candidat: Candidat = {
    id: 0,
    nom: '',
    email: '',
    competences: '',
    experience: 0
  };

  selectedFile: File | null = null;
  selectedFileName: string = '';
  isSubmitting: boolean = false;
  submitError: string = '';
  fileError: string = '';

  private readonly MAX_FILE_SIZE = 5 * 1024 * 1024;
  private readonly ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];

  constructor(
    private candidatService: CandidatService,
    private router: Router
  ) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    this.fileError = '';
    this.submitError = '';
    this.selectedFile = null;
    this.selectedFileName = '';

    if (!file) return;

    if (file.size > this.MAX_FILE_SIZE) {
      this.fileError = `Le fichier ne doit pas dépasser ${this.MAX_FILE_SIZE / 1024 / 1024}Mo`;
      return;
    }

    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!this.ALLOWED_EXTENSIONS.includes(fileExtension)) {
      this.fileError = `Extension non supportée. Utilisez ${this.ALLOWED_EXTENSIONS.join(', ')}`;
      return;
    }

    this.selectedFile = file;
    this.selectedFileName = file.name;
  }

  onSubmit(): void {
    this.submitError = '';
    this.fileError = '';

    if (!this.selectedFile) {
      this.fileError = 'Veuillez sélectionner un fichier CV';
      return;
    }

    this.isSubmitting = true;

    // 1. Construire le payload JSON conforme au DTO backend
    const candidatPayload = {
      nom: this.candidat.nom.trim(),
      email: this.candidat.email.trim(),
      competences: this.candidat.competences.trim(),   // orthographe "competences"
      experience: this.candidat.experience             // le backend attend "experience"
    };

    const formData = new FormData();
    formData.append('candidat', JSON.stringify(candidatPayload));
    formData.append('cv', this.selectedFile);

    this.candidatService.createCandidatWithCV(formData).subscribe({
      next: () => {
        this.isSubmitting = false;
        alert('Candidat créé avec succès !');
        this.router.navigate(['/candidats']);
      },
      error: (error: any) => {
        this.isSubmitting = false;
        this.handleError(error); 
      }
    });
  }

  private handleError(error: any): void {
    if (error.error && typeof error.error === 'string') {
      this.submitError = error.error;
    } else if (error.message) {
      this.submitError = error.message;
    } else {
      this.submitError = 'Une erreur est survenue lors de l\'envoi du formulaire.';
    }
    console.error('Erreur lors de la soumission :', error);
  }
}