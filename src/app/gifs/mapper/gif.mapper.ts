import { Gif } from '../interfaces/gif.interfaces';
import { Datum } from '../interfaces/giphy.interfaces';

export class GifMaper {
  static toGifList(item: Datum): Gif {
    return {
      id: item.id,
      title: item.title,
      url: item.images.original.url,
    };
  }

  static MapDataGif(item: Datum[]): Gif[] {
    return item.map(this.toGifList);
  }
}
