import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';

import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-projects-section',
  standalone: true,
  imports: [SectionHeadingComponent],
  templateUrl: './projects-section.component.html',
  styleUrl: './projects-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsSectionComponent {
  private readonly portfolioData = inject(PortfolioDataService);

  readonly profile = this.portfolioData.profile;
  readonly selectedTechnology = signal(this.profile().projectLabels.all);
  readonly filters = computed(() => [this.profile().projectLabels.all, ...this.portfolioData.projectTechnologies()]);
  readonly projects = computed(() => {
    const activeFilter = this.selectedTechnology();

    if (activeFilter === this.profile().projectLabels.all) {
      return this.portfolioData.projects();
    }

    return this.portfolioData.projects().filter((project) => project.technologies.includes(activeFilter));
  });

  selectTechnology(technology: string): void {
    this.selectedTechnology.set(technology);
  }
}
