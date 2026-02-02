// Main App Component - Root component with layout
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="container">
      <h1>Reminder App</h1>
      <app-clock></app-clock>
      <app-reminder-list></app-reminder-list>
    </div>
  `,
  styles: []
})
export class AppComponent {
  title = 'reminder-app';
}
