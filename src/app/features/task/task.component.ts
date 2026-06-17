import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-task',
  standalone: true,
  templateUrl: './task.component.html',
  styleUrl: './task.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskComponent implements OnInit {
  private readonly i18n = inject(I18nService);
  readonly title = 'Tasks';

  ngOnInit(): void {
    // Feature lifecycle hook — extend per module
    void this.i18n;
  }
}
