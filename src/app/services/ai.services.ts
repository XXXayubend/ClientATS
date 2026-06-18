import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ScoreRequest, ScoreResponse } from '../models/ai.model';

@Injectable({
  providedIn: 'root'
})
export class AiEvaluationService {
    private readonly apiUrl = 'http://localhost:8081/api/scoring';

  constructor(private http: HttpClient) {}

  evaluateMatch(candidatId: number, offreId: number): Observable<ScoreResponse> {
    const payload: ScoreRequest = { candidatId, offreId };
    return this.http.post<ScoreResponse>(this.apiUrl, payload);
  }
}