import { Component, inject } from '@angular/core';
import { MovieService } from '../../services/movie-service';

@Component({
  selector: 'app-wishlist',
  imports: [],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {
movieService = inject(MovieService);  
wishlist = this.movieService.wishList;

}
