import { Component } from '@angular/core';
import { SalesPerson } from './sales-person';

@Component({
  selector: 'app-sales-person-list',
  standalone: false,
  templateUrl: './sales-person-list.html',
  styleUrl: './sales-person-list.css',
})
export class SalesPersonList {
  SalesPersonList: SalesPerson[] = [new SalesPerson('liki', 'p', 'liki@gmail.com', 5000),
    new SalesPerson('john', 'doe', 'johndoe@gmail.com', 9000),
    new SalesPerson('aron', 'smith', 'aronsmith@gmail.com', 10000)
  ];

  constructor(){ }

  ngOnInit(){
    
  }
}
