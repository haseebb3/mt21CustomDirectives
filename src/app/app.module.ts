import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { highterExample } from './highterExample/directives.component';
import { cssHighlighter } from './Directives/cssHighlighterDirective';
import { CreditCardDirective } from './Directives/credit-card.directive';
import {MatButtonModule} from "@angular/material/button";
import { PasswordToggleDirective } from './Directives/password-toggle.directive';
import { TooltipDirective } from './Directives/tooltip.directive';
import { DirectiveShowcaseComponent } from './directive-showcase/directive-showcase.component';
// import { AgentDirectiveExampleComponent } from './components/agent-directive-example/agent-directive-example.component'



@NgModule({
  declarations: [
    AppComponent,
    highterExample,
    cssHighlighter,
    CreditCardDirective,
    PasswordToggleDirective,
    TooltipDirective,
    DirectiveShowcaseComponent,
    
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
