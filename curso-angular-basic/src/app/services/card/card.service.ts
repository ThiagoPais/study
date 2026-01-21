import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ICard } from 'src/app/components/card/ICard';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CardService {

  private apiUrl = 'http://localhost:3010/pensamentos';

  constructor(private httpClient: HttpClient) { }

  getCards(): Observable<ICard[]> {
    return this.httpClient.get<ICard[]>(this.apiUrl);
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

  deleteCard(id: number): Observable<ICard> {
    return this.httpClient.delete<ICard>(`${this.apiUrl}/${id}`);
  }
}
