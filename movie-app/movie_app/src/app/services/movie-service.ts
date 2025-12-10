import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Movie } from '../interfaces/movie';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private http = inject(HttpClient);
  private apiKey = environment.apiKey;
  public movieList : Movie[] = [];
  public wishList : Movie[] = [];
  
  getMovieList() : Observable<Movie[]> {
     return this.http.get(`https://api.themoviedb.org/3/movie/now_playing?api_key=${this.apiKey}`).pipe(
      map((Response: any) => Response.results)
     );
  }
  // j'ai pas compris cette méthode là
  getMoviebyId(id: number) : Observable<Movie> {
    return this.http.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${this.apiKey}`).pipe(
      map((Response: any) => Response)
    );
  }
}
