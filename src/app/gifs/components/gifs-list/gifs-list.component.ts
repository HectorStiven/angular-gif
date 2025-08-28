import { ChangeDetectionStrategy, Component, effect, input } from '@angular/core';
import { GifListItemComponent } from "./gif-list-item/gif-list-item.component";
import { Gif } from '../../interfaces/gif.interfaces';

@Component({
  selector: 'app-gifs-list',
  imports: [GifListItemComponent],
  templateUrl: './gifs-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifsListComponent {

  gif = input.required<Gif[]>();

  constructor() {
    // 🔎 Este log te dice si realmente llegan gifs al componente padre
    effect(() => {
      console.log('📌 [PADRE] GIFS desde input:', this.gif());
    });
  }
}
