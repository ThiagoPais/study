import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ICard } from 'src/app/components/card/ICard';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CardService {

  private readonly apiUrl = 'http://localhost:3010/pensamentos';

  constructor(private readonly httpClient: HttpClient) { }

  getCards(page: number, filter: string, onlyFavorites: boolean): Observable<ICard[]> {
    const pageSize = 6;
    let params = new HttpParams()
      .set('_page', page)
      .set('_limit', pageSize)

      if(onlyFavorites) {
        params = params.set('favorite', 'true');
      }
    
    if(filter.trim().length > 2){
      params = params.set('q', filter);
    }
      
    return this.httpClient.get<ICard[]>(this.apiUrl, { params });
  }

  postCard(card: ICard): Observable<ICard> {
    return this.httpClient.post<ICard>(this.apiUrl, card);
  }
  
  getById(id: number): Observable<ICard> {
    return this.httpClient.get<ICard>(`${this.apiUrl}/${id}`);
  }

  patchCard(card: ICard): Observable<ICard> {
    return this.httpClient.patch<ICard>(`${this.apiUrl}/${card.id}`, card);
  }

  favoriteCard(card: ICard): Observable<ICard> {
    return this.httpClient.patch<ICard>(`${this.apiUrl}/${card.id}`, {
      favorite: !card.favorite
    });
  }

  deleteCard(id: number): Observable<ICard> {
    return this.httpClient.delete<ICard>(`${this.apiUrl}/${id}`);
  }
}
