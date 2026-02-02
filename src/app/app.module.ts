// Angular App Module - Main module configuration
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { ClockComponent } from './clock/clock.component';
import { ReminderListComponent } from './reminder-list/reminder-list.component';

@NgModule({
  declarations: [
    AppComponent,
    ClockComponent,
    ReminderListComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
