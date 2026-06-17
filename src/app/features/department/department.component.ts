import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-department',
  standalone: true,
  templateUrl: './department.component.html',
  styleUrl: './department.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DepartmentComponent implements OnInit {
  private readonly i18n = inject(I18nService);
  readonly title = 'Departments';

  ngOnInit(): void {
    // Feature lifecycle hook — extend per module
    void this.i18n;
  }
}
