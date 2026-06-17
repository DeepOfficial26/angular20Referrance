import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-analytics',
  standalone: true,
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnalyticsComponent implements OnInit {
  private readonly i18n = inject(I18nService);
  readonly title = 'Analytics';

  ngOnInit(): void {
    // Feature lifecycle hook — extend per module
    void this.i18n;
  }
}
