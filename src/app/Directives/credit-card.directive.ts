import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appCreditCard]'
})
export class CreditCardDirective {

  constructor() { }

  // @HostListener('input', ['$event'])
  // onKeyUp(event: Event) {
  //   let getValue = (event.target as HTMLInputElement).value;

  //   let formatttedValue = getValue.replace(/\D/g,'');    

  //   formatttedValue = formatttedValue.substring(0, 16);
  //   console.log(formatttedValue);
  //   // 7575757575757575 =[ 4545 4545 4545 4544]
  //   let formattingArr = [];
  //   for (let i = 0; i < formatttedValue.length; i += 4) {
  //     formattingArr.push(formatttedValue.slice(i, i + 4));
  //   }
  //   return getValue = formattingArr.join(" ");
  // }


  @HostListener('keyup', ['$event'])
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let getValue = input.value;

    let formatttedValue = getValue.replace(/\D/g, '');    

    formatttedValue = formatttedValue.substring(0, 16);
    console.log(formatttedValue);
    // 7575757575757575 =[ 4545 4545 4545 4544]
    let formattingArr = [];
    for (let i = 0; i < formatttedValue.length; i += 4) {
      formattingArr.push(formatttedValue.slice(i, i + 4));
    }
    input.value = formattingArr.join(" ");

    
  }


}


