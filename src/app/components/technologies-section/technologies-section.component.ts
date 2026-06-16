import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-technologies-section',
  standalone: true,
  imports: [SectionHeadingComponent],
  templateUrl: './technologies-section.component.html',
  styleUrl: './technologies-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TechnologiesSectionComponent {
  private readonly portfolioData = inject(PortfolioDataService);

  readonly profile = this.portfolioData.profile;
}
