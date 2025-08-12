import {createReducer, on} from '@ngrx/store';
import * as ProductActions from '../actions/product.actions'
import {ProductModel} from '../../model/product.model';
import {ProductState} from '../state/product.state';

export const initialState: ProductState = {
  productList: <ProductModel[]>[]
}

export const productReducer = createReducer(
  initialState,
  on(ProductActions.addProduct, (state, {type,product}) => {
    return {
      ...state,
      productList: [...state.productList, product]
    }
  }),
)
