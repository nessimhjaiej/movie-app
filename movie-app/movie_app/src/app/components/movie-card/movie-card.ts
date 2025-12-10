import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { inject } from '@angular/core';
import { OnInit } from '@angular/core';
import { Movie } from '../../interfaces/movie';
import { MovieService } from '../../services/movie-service';

@Component({
  selector: 'app-movie-card',
  imports: [],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard implements OnInit{ 
  Route = inject(ActivatedRoute);
  movieId : number =0
  movie : Movie | null=null; //ça peut être null ou undefined
  // déconseillé d'utiliser any 
  buttonDisabled: boolean = false;
  movieService = inject(MovieService);  
  ngOnInit(): void {  
    this.movieId = this.Route.snapshot.params['id'];
    if(this.movieService.wishList.find(movie=> movie.id == this.movieId)){
      this.buttonDisabled = true;
    } 
    this.movieService.getMoviebyId(this.movieId).subscribe(
      Response=> this.movie = Response
    );
  }
  add_to_wishList(movie: Movie) { 
    this.movieService.wishList.push(movie); 
    this.buttonDisabled = true;
  }
}
