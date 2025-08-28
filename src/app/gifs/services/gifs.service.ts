import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import type { Gifresponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif.interfaces';
import { GifMaper } from '../mapper/gif.mapper';
import TrendingComponent from '../pages/trending/trending.component';
import { map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GifsService {
  trendingGif = signal<Gif[]>([]);
  TrendingLoading = signal(false);

  buscarHistorial = signal<Record<string, Gif[]>>({});
  buscarHistorialLLaves = computed(() => Object.keys(this.buscarHistorial()));

  constructor(private http: HttpClient) {
    // ✅ Inyección correcta
    this.leerlosgits();
  }

  leerlosgits() {
    this.http
      .get<Gifresponse>(`${environment.base_url}/gifs/trending`, {
        params: {
          api_key: environment.apystivenstikers,
          limit: '25',
        },
      })
      .subscribe((resp) => {
        console.log('respuesta', resp); // ✅ recuerda suscribirte para ejecutar la petición
        const gifs = GifMaper.MapDataGif(resp.data);
        console.log('gifs', gifs);
        this.trendingGif.set(gifs);
        this.TrendingLoading.set(false);
      });
  }

  buscarGif(query: string) {
    return this.http
      .get<Gifresponse>(`${environment.base_url}/gifs/search`, {
        params: {
          api_key: environment.apystivenstikers,
          limit: '25',
          q: query,
        },
      })
      .pipe(
        // map(({data}) => data),
        map((items) => GifMaper.MapDataGif(items.data)),
        tap((items) => {
          this.buscarHistorial.update((historial) => ({
            ...historial,
            [query.toLowerCase()]: items,
          }));
        })
      );

    // .subscribe((resp) => {
    //   const gifs = GifMaper.MapDataGif(resp.data);
    //   console.log('buscador', gifs);

    // });
  }
}
