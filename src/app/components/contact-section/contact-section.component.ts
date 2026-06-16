import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [SectionHeadingComponent],
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactSectionComponent {
  private readonly portfolioData = inject(PortfolioDataService);

  readonly profile = this.portfolioData.profile;
  readonly socialLinks = this.portfolioData.socialLinks;
}
