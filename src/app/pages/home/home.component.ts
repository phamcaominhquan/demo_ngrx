import {Component, OnInit} from '@angular/core';
import {ProductModel} from '../../model/product.model';
import {Observable, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {ProductState} from '../../ngrx/state/product.state';
import {
  MatCard, MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardImage,
    MatCardContent,

    AsyncPipe,
    MatCardActions,
    MatButton
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent  {
  products$!: Observable<ProductModel[]> ;
  subscriptions: Subscription[] = [];
  constructor(private store: Store<{
    product: ProductState
  }>) {

    this.products$=this.store.select('product', 'productList');
    this.subscriptions.push(
      this.products$.subscribe(product => {
        console.log(product);
      })
    )
  }







}
