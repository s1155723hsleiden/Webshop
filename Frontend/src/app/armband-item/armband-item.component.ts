
import {ArmbandItemModel} from '../models/ArmbandItem.model';
import { RouterModule } from '@angular/router';
import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-armband-item',
  imports: [RouterModule],
  templateUrl: './armband-item.component.html',
  styleUrl: './armband-item.component.scss'
})
export class ArmbandItemComponent {


  @Input()
  public ArmbandItemModel: ArmbandItemModel = {id:0,description:"",name:"",price:0,image:"",category:""};
}


