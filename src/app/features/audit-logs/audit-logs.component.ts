import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-audit-logs',
  standalone: true,
  templateUrl: './audit-logs.component.html',
  styleUrl: './audit-logs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditLogsComponent implements OnInit {
  private readonly i18n = inject(I18nService);
  readonly title = 'Audit Logs';

  ngOnInit(): void {
    // Feature lifecycle hook — extend per module
    void this.i18n;
  }
}
