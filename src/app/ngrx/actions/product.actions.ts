import {createAction, props} from '@ngrx/store';
import {ProductModel} from '../../model/product.model';


export const getAllProducts=createAction('[Product] GetAllProducts');

export const addProduct=createAction('[Product] Add Product', props<{product: ProductModel}>(),
);
