import {ChangeDetectionStrategy, Component} from '@angular/core';
import {Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import * as CounterAction from '../../ngrx/actions/couter.actions'
import {MatButton, MatIconButton} from '@angular/material/button';
import {AsyncPipe} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {MatToolbar} from '@angular/material/toolbar';
import {Router} from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    MatButton,
    AsyncPipe,
    MatIconModule,
    MatIconButton,
    MatToolbar
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  count$!: Observable<number>;



  constructor(public store: Store<{
                count: number
              }>,
              private router: Router
  ) {
    this.count$=this.store.select(state => state.count);
  }

  increment() {
    this.store.dispatch(CounterAction.increment())
  }
  decrement() {
    this.store.dispatch(CounterAction.decrement())
  }
  navigateToHome(){
    this.router.navigate(['/home']);
  }
  navigateToUpload(){
    this.router.navigate(['/upload']);
  }
}
