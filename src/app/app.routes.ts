import { Routes } from '@angular/router';
import DashboarPageComponent from './gifs/pages/dashboar-page/dashboar-page.component';
import TrendingComponent from './gifs/pages/trending/trending.component';
import SearchComponent from './gifs/pages/search/search.component';


export const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboarPageComponent,
  children: [
    {
      path: 'trending',
      component: TrendingComponent
    },
    {
      path: 'search',
      component: SearchComponent
    },
    {
      path: '**',
      redirectTo: 'trending'
    }
  ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }

];
