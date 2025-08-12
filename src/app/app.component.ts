import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatButton} from '@angular/material/button';
import {CountComponent} from './component/count/count.component';
import {HeaderComponent} from './component/header/header.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatButton, CountComponent, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'ngrx';
}
