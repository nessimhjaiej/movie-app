import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { MovieService } from '../../services/movie-service';
import { NgStyle } from '@angular/common';
@Component({
  selector: 'app-head-bar',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './head-bar.html',
  styleUrls: ['./head-bar.css']
})
export class HeadBarComponent {
  faHeart = faHeart;  // MUST be a normal property
  router = inject(Router);
  movieService = inject(MovieService);

  
  navigateTo() {
    this.router.navigate(['wishlist']); 
}
}
export class HeadBar extends HeadBarComponent {
  // This class can be used for additional logic or properties if needed
}
