import { Routes } from '@angular/router';
import { Basics } from './basics/basics';
import { DependentState } from './dependent-state/dependent-state';

export const routes: Routes = [
  {
    path: 'basics',
    component: Basics,
  },
  {
    path: 'dependent',
    component: DependentState,
  },
];
