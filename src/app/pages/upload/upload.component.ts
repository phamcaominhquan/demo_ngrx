import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {ProductModel} from '../../model/product.model';
import {MatFormField, MatHint, MatInput, MatLabel, MatSuffix} from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';
import {MatButton} from '@angular/material/button';
import {Store} from '@ngrx/store';
import {ProductState} from '../../ngrx/state/product.state';
import {addProduct} from '../../ngrx/actions/product.actions';
import {Observable, Subscription} from 'rxjs';
import {MatCard} from '@angular/material/card';
@Component({
  selector: 'app-upload',
  imports: [ReactiveFormsModule, MatFormField, MatInput, MatSuffix, MatFormField, MatLabel, MatIconModule, MatHint, MatButton, MatCard],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.scss'
})
export class UploadComponent implements OnInit, OnDestroy{

  product!: ProductModel;
  productList$!: Observable<ProductModel[]>
  subscriptions: Subscription[] = [];

  constructor(private store: Store<{
    product: ProductState
  }>) {
    this.productList$ = this.store.select('product','productList')
  }

  ngOnInit() {
    this.subscriptions.push(
      this.store.subscribe(products => {
        console.log(products);
      })
    )

  }

  ngOnDestroy() {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }

  productForm = new FormGroup({
    id: new FormControl(''),
    name: new FormControl(''),
    description: new FormControl(''),
    price: new FormControl(0),
    imageUrl: new FormControl(''),
  })

  submit(){
    if(this.productForm.valid){
      let productData: ProductModel= {
        id: this.productForm.value.id|| '',
        name: this.productForm.value.name||'',
        description: this.productForm.value.description||'',
        price: this.productForm.value.price||0,
        imageUrl: this.productForm.value.imageUrl||'',
      }
      console.log(productData);

      this.store.dispatch(addProduct({
        product: productData
      }))
    }
  }

}
