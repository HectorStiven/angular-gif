import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { GifsListComponent } from '../../components/gifs-list/gifs-list.component';
import { GifsService } from '../../services/gifs.service';
import { Gif } from '../../interfaces/gif.interfaces';

@Component({
  selector: 'app-search',
  imports: [GifsListComponent],
  templateUrl: './search.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class SearchComponent {
  buscador = inject(GifsService);
  gifiltrados=signal<Gif[]>([]);


  onSearch(query: string) {
    console.log('Buscando gifs de:', query);
    this.buscador.buscarGif(query).subscribe((resp)=>{
      console.log('resultado de la busqueda', resp);
      this.gifiltrados.set(resp);
    });
  }
}
