import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-professional-timeline-section',
  standalone: true,
  imports: [SectionHeadingComponent],
  templateUrl: './professional-timeline-section.component.html',
  styleUrl: './professional-timeline-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfessionalTimelineSectionComponent {
  private readonly portfolioData = inject(PortfolioDataService);

  readonly profile = this.portfolioData.profile;
}
