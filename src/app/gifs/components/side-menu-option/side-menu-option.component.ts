import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GifsService } from '../../services/gifs.service';

interface MenuOption {
  label: string;
  icon: string;
  route: string;
  SubLavel: String;
}

@Component({
  selector: 'app-side-menu-option',
  imports: [RouterLink],
  templateUrl: './side-menu-option.component.html',
})
export default class SideMenuOptionComponent {

servicioHistorial=inject(GifsService);


  MenuOptions: MenuOption[] = [
    {
      label: 'Trending',
      icon: 'home',
      route: '/dashboard/trending',
      SubLavel: 'Main',
    },
    {
      label: 'Buscador',
      icon: 'info',
      route: '/dashboard/search',
      SubLavel: 'Main',
    },
  ];
}
