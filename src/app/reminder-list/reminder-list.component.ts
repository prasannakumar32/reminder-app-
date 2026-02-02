// Reminder List Component - Manages reminders with validation
import { Component, OnInit, OnDestroy } from '@angular/core';
import { interval, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

// Interface for reminder objects
interface Reminder {
  id: number;
  text: string;
  time: string;
  isCompleted: boolean;
}

@Component({
  selector: 'app-reminder-list',
  template: `
    <div class="reminder-input">
      <div class="input-group">
        <input 
          type="text" 
          class="reminder-text" 
          placeholder="Enter reminder text..."
          [(ngModel)]="newReminderText"
          (keyup.enter)="addReminder()"
          [class.error]="errors.text"
          (blur)="validateText()"
        />
        <button class="time-picker-btn" (click)="showTimePicker()">
          <span class="green-clock">🕐</span>
        </button>
        <input 
          type="time" 
          class="time-input" 
          [(ngModel)]="newReminderTime"
          *ngIf="showTimeInput"
          [class.error]="errors.time"
          (blur)="validateTime()"
        />
      </div>
      
      <div class="validation-errors" *ngIf="hasErrors()">
        <div class="error-item" *ngIf="errors.text">
          <span class="error-icon">⚠️</span>
          {{ errors.text }}
        </div>
        <div class="error-item" *ngIf="errors.time">
          <span class="error-icon">⚠️</span>
          {{ errors.time }}
        </div>
      </div>
    </div>

    <div class="reminder-list">
      <div *ngIf="reminders.length === 0" class="empty-state">
        <h3>No reminders yet</h3>
        <p>Add your first reminder to get started!</p>
      </div>
      
      <div *ngFor="let reminder of reminders" 
           class="reminder-item"
           [class.completed]="reminder.isCompleted">
        <div class="reminder-content">
          <div class="reminder-text" 
               [class.strikethrough]="reminder.isCompleted">
            {{ reminder.text }}
          </div>
          <div class="reminder-time">
            <span class="clock-icon">🕐</span>
            {{ reminder.time }}
            <span class="time-status" *ngIf="isTimeInPast(reminder.time)" [class.past]="true">
              (Past due)
            </span>
          </div>
        </div>
      </div>
    </div>

    <button class="add-btn-bottom" (click)="addReminder()" 
            [disabled]="!canAddReminder()">
      <span>➕</span> Add Reminder
    </button>
  `,
  styles: []
})
export class ReminderListComponent implements OnInit, OnDestroy {
  reminders: Reminder[] = [];
  newReminderText: string = '';
  newReminderTime: string = '';
  showTimeInput: boolean = false;
  private destroy$ = new Subject<void>();
  private nextId: number = 1;
  
  // Error messages for validation
  errors = {
    text: '',
    time: ''
  };

  ngOnInit() {
    this.startReminderChecker();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Starts the reminder checker interval
  private startReminderChecker() {
    interval(1000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.checkReminders();
      });
  }

  // Checks all reminders and marks completed ones
  private checkReminders() {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5);

    this.reminders.forEach(reminder => {
      if (!reminder.isCompleted && reminder.time <= currentTime) {
        reminder.isCompleted = true;
      }
    });
  }

  // Adds a new reminder after validation
  addReminder() {
    this.validateText();
    this.validateTime();
    
    if (this.hasErrors()) {
      return;
    }

    if (!this.newReminderText.trim() || !this.newReminderTime) {
      return;
    }

    const newReminder: Reminder = {
      id: this.nextId++,
      text: this.newReminderText.trim(),
      time: this.newReminderTime,
      isCompleted: false
    };

    this.reminders.push(newReminder);
    this.newReminderText = '';
    this.newReminderTime = '';
    this.showTimeInput = false;
    this.clearErrors();
  }

  // Toggles time picker visibility
  showTimePicker() {
    this.showTimeInput = !this.showTimeInput;
    if (this.showTimeInput) {
      const now = new Date();
      now.setHours(now.getHours() + 1);
      this.newReminderTime = now.toTimeString().slice(0, 5);
    }
  }

  // Validates reminder text input
  validateText() {
    if (!this.newReminderText.trim()) {
      this.errors.text = 'Reminder text is required';
    } else if (this.newReminderText.trim().length < 3) {
      this.errors.text = 'Reminder text must be at least 3 characters';
    } else if (this.newReminderText.trim().length > 100) {
      this.errors.text = 'Reminder text must be less than 100 characters';
    } else {
      this.errors.text = '';
    }
  }

  // Validates time input
  validateTime() {
    if (!this.newReminderTime) {
      this.errors.time = 'Time is required';
    } else if (this.isTimeInPast(this.newReminderTime)) {
      this.errors.time = 'Cannot set reminder for past time';
    } else {
      this.errors.time = '';
    }
  }

  // Checks if there are any validation errors
  hasErrors(): boolean {
    return !!(this.errors.text || this.errors.time);
  }

  // Clears all validation errors
  clearErrors() {
    this.errors.text = '';
    this.errors.time = '';
  }

  // Determines if a reminder can be added
  canAddReminder(): boolean {
    return this.newReminderText.trim().length >= 3 && 
           this.newReminderText.trim().length <= 100 && 
           !!this.newReminderTime && 
           !this.isTimeInPast(this.newReminderTime) &&
           !this.hasErrors();
  }

  // Checks if a given time is in the past
  isTimeInPast(time: string): boolean {
    if (!time) return false;
    
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const reminderDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const [hours, minutes] = time.split(':').map(Number);
    reminderDate.setHours(hours, minutes, 0, 0);
    
    return reminderDate < now;
  }
}
