import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';  
import { inject } from '@angular/core';
import { MovieService } from '../../services/movie-service';

@Component({
  selector: 'app-search-bar',
  imports: [FontAwesomeModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  faMagnifyingGlass = faMagnifyingGlass;  
  movieService = inject(MovieService);
  updateMovieList(title: string) {
    this.movieService.getMovieList().subscribe(
      Response => this.movieService.movieList = Response.filter(
        movie => movie.title.toLowerCase().includes(title.toLowerCase())
      )
    );
  }

}
 