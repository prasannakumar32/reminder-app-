// Clock Component - Live clock with fast mode functionality
import { Component, OnDestroy, OnInit } from '@angular/core';
import { interval, Subject } from 'rxjs';
import { takeUntil, map } from 'rxjs/operators';

@Component({
  selector: 'app-clock',
  template: `
    <div class="clock-display">
      <div class="live-clock" 
           [class.fast-mode]="isFastMode"
           (click)="toggleFastMode()">
        {{ currentTime }}
      </div>
    </div>
  `,
  styles: []
})
export class ClockComponent implements OnInit, OnDestroy {
  currentTime: string = '';
  isFastMode: boolean = false;
  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.updateTime();
    this.startClock();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Starts the clock interval based on current mode
  private startClock() {
    interval(1000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.updateTime();
      });
  }

  // Updates the current time display
  private updateTime() {
    const now = new Date();
    if (this.isFastMode) {
      now.setMinutes(now.getMinutes() + 1);
    }
    this.currentTime = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  }

  // Toggles between normal and fast mode
  toggleFastMode() {
    this.isFastMode = !this.isFastMode;
    this.destroy$.next();
    this.destroy$ = new Subject<void>();
    this.startClock();
  }
}
