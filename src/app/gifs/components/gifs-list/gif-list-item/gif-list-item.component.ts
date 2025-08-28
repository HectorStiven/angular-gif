import { Component, effect, input } from '@angular/core';

@Component({
  selector: 'app-gif-list-item',
  imports: [],
  templateUrl: './gif-list-item.component.html',
})
export class GifListItemComponent {

  imageUrlss = input.required<string>();

  constructor() {
    // 🔎 Este log te dice si el hijo recibe correctamente el URL
    effect(() => {
      console.log('🖼️ [HIJO] URL recibida:', this.imageUrlss());
    });
  }
}
