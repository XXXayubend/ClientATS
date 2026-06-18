import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Offre, OffreBackendResponse } from '../models/offre.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OffreService {
  private readonly apiUrl = `${environment.apiUrl}/offres`;

  constructor(private http: HttpClient) {}

  getAllOffres(): Observable<Offre[]> {
    return this.http.get<OffreBackendResponse[]>(this.apiUrl).pipe(
      map(offres => offres.map(o => this.mapToOffre(o)))
    );
  }

  createOffre(offre: Offre): Observable<Offre> {
    const payload = {
      titre: offre.titre,
      competences: offre.competences
    };
    return this.http.post<Offre>(this.apiUrl, payload);
  }

  private mapToOffre(backendResponse: OffreBackendResponse): Offre {
    return {
      id: backendResponse.id,
      titre: backendResponse.titre,
      competences: backendResponse.competences  
    };
  }
}