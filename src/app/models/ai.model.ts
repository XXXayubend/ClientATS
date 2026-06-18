export interface ScoreRequest {
  candidatId: number;
  offreId: number;
}

export interface ScoreResponse {
  score: number;                 
  justification: string;          
  candidatNom?: string;          
  offreTitre?: string;       
}