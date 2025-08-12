import {ChangeDetectionStrategy, Component, OnDestroy, OnInit} from '@angular/core';
import * as CounterAction from '../../ngrx/actions/couter.actions'
import {Observable, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-count',
  imports: [
    MatButton
  ],
  templateUrl: './count.component.html',
  styleUrl: './count.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CountComponent implements OnInit, OnDestroy {
  count$!: Observable<number>;
  countInCount=0
  supscriptions: Subscription[]=[];


  constructor(
    private store: Store<{
      count: number
    }>
  ) {
    //cach1
    this.count$=this.store.select('count');
  }



  ngOnInit() {
    this.supscriptions.push(
      this.count$.subscribe(count => {
        this.countInCount=count
        console.log(count);
      })
    )
  }

  ngOnDestroy() {
    this.supscriptions.forEach(subscription => subscription.unsubscribe());
  }

  increment() {
    this.store.dispatch(CounterAction.increment())
  }
  decrement() {
    this.store.dispatch(CounterAction.decrement())
  }
  reset(){
    this.store.dispatch(CounterAction.reset())
  }

}
