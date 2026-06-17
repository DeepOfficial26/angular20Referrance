import { Component, ChangeDetectionStrategy, inject, computed, signal, resource } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '../../core/services/api.service';
import { EventBusService } from '../../core/services/event-bus.service';
import { AuthStateService } from '../../core/state/auth-state.service';
import { API_ENDPOINTS } from '../../core/constants/api.constants';
import { RelativeTimePipe } from '../../shared/pipes/utility.pipes';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatCardModule, MatIconModule, RelativeTimePipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  private readonly api = inject(ApiService);
  private readonly eventBus = inject(EventBusService);
  private readonly authState = inject(AuthStateService);

  readonly user = this.authState.user;

  readonly statsResource = resource({
    loader: async () => {
      const [employees, projects, tasks, attendance] = await Promise.all([
        firstValueFrom(this.api.get<unknown[]>(API_ENDPOINTS.employees)),
        firstValueFrom(this.api.get<unknown[]>(API_ENDPOINTS.projects)),
        firstValueFrom(this.api.get<unknown[]>(API_ENDPOINTS.tasks)),
        firstValueFrom(this.api.get<unknown[]>(API_ENDPOINTS.attendance)),
      ]);
      return {
        employees: employees.length,
        projects: projects.length,
        tasks: tasks.length,
        attendance: attendance.length,
      };
    },
  });

  readonly stats = computed(() => this.statsResource.value());
  readonly loading = computed(() => this.statsResource.isLoading());
  readonly recentActivity = signal([
    { action: 'Employee created', time: new Date(Date.now() - 3600000).toISOString() },
    { action: 'Project milestone completed', time: new Date(Date.now() - 7200000).toISOString() },
    { action: 'Task assigned', time: new Date(Date.now() - 86400000).toISOString() },
  ]);
}
