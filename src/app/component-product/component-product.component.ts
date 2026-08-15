import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-component-product',
  templateUrl: './component-product.component.html',
  styleUrls: ['./component-product.component.css']
})
export class ComponentProductComponent implements OnInit {
  
  count=0
  showMessage="no product added in cart"
  showtxt='';
  constructor() { }
  onClick(){
    if(this.count < 5){
      this.count++
      this.showMessage=`${this.count} product added in cart.`
    }
  }
    onRemove(){
      if(this.count > 0){
       
        this.count--
        this.showMessage=`${this.count} product remove from cart.`
        
      }
    }
    
  onSubmit(ele:HTMLInputElement){

    this.showtxt= ele.value

    ele.value=''
  }
  
  ngOnInit(): void {
  }

}
