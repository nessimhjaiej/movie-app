import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeadBarComponent } from './components/head-bar/head-bar';
import { SearchBar } from './components/search-bar/search-bar';
import { MovieList } from './components/movie-list/movie-list';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeadBarComponent, SearchBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('movie_app');
}
