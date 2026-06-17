import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-project',
  standalone: true,
  templateUrl: './project.component.html',
  styleUrl: './project.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectComponent implements OnInit {
  private readonly i18n = inject(I18nService);
  readonly title = 'Projects';

  ngOnInit(): void {
    // Feature lifecycle hook — extend per module
    void this.i18n;
  }
}
