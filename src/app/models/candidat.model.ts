export interface Candidat {
  id?: number;
  nom: string;
  email: string;
  competences: string;
  experience: number;
  cvFileName?: string;
  cvPath?: string;
}

export interface CandidatBackendResponse {
  id: number;
  nom: string;
  email: string;
  competences: string;
  experience: number;
  cvFileName?: string;
  cvUrl?: string;
  createdAt?: string;
}