import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Candidat, CandidatBackendResponse } from '../models/candidat.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CandidatService {
  private readonly apiUrl = `${environment.apiUrl}/candidats`;

  constructor(private http: HttpClient) {}

  getAllCandidats(): Observable<Candidat[]> {
    return this.http.get<CandidatBackendResponse[]>(this.apiUrl).pipe(
      map(candidats => candidats.map(c => this.mapToCandidat(c)))
    );
  }

  getCandidatById(id: number): Observable<Candidat> {
    return this.http.get<Candidat>(`${this.apiUrl}/${id}`);
  }

  createCandidatWithCV(formData: FormData): Observable<Candidat> {
    return this.http.post<Candidat>(`${this.apiUrl}`, formData);
  }

  downloadCV(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${id}/cv`, { responseType: 'blob' });
  }

  getCVFileName(id: number): Observable<string> {
    return this.getCandidatById(id).pipe(
      map(candidat => candidat.cvFileName || '')
    );
  }

  private mapToCandidat(backendResponse: CandidatBackendResponse): Candidat {
    return {
      id: backendResponse.id, 
      nom: backendResponse.nom,
      email: backendResponse.email,
      competences: backendResponse.competences,
      experience: backendResponse.experience,
      cvFileName: backendResponse.cvFileName,
      cvPath: backendResponse.cvUrl
    };
  }
}