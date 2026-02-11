import {ArmbandItemModel} from './ArmbandItem.model';

export interface CartItem {
  product: ArmbandItemModel;
  amount: number;
}
