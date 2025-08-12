import {createAction, createReducer, on} from '@ngrx/store';
import * as CounterAction from '../actions/couter.actions'


export const initialState=0;

export const couterReducer= createReducer(
  initialState,
  on(CounterAction.increment, (state) =>  state+1),
  on(CounterAction.decrement, (state) => state-1),
  on(CounterAction.reset, (state) => state=0),
)
