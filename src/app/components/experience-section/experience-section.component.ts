import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-experience-section',
  standalone: true,
  imports: [SectionHeadingComponent],
  templateUrl: './experience-section.component.html',
  styleUrl: './experience-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceSectionComponent {
  private readonly portfolioData = inject(PortfolioDataService);

  readonly profile = this.portfolioData.profile;
  readonly experiences = this.portfolioData.experiences;
}
