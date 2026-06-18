import { Routes } from '@angular/router';
import { OffreListComponent } from './component/offre-list/offre-list.component';
import { OffreFormComponent } from './component/offre-form/offre-form.component';
import { CandidatListComponent } from './component/candidat-list/candidat-list.component';
import { CandidatFormComponent } from './component/candidat-form/candidat-form.component';
import { ScoreCandidatComponent } from './component/score-candidat/score-candidat.component';

export const routes: Routes = [
  { path: 'offres', component: OffreListComponent },
  { path: 'offres/ajouter', component: OffreFormComponent },
  { path: 'candidats', component: CandidatListComponent },
  { path: 'candidats/ajouter', component: CandidatFormComponent },
  { path: 'score/:id', component: ScoreCandidatComponent },
  { path: '', redirectTo: '/offres', pathMatch: 'full' }
];