import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-certifications-section',
  standalone: true,
  imports: [SectionHeadingComponent],
  templateUrl: './certifications-section.component.html',
  styleUrl: './certifications-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CertificationsSectionComponent {
  private readonly portfolioData = inject(PortfolioDataService);

  readonly profile = this.portfolioData.profile;
  readonly certifications = this.portfolioData.certifications;
}
