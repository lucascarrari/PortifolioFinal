import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroSectionComponent {
  private readonly portfolioData = inject(PortfolioDataService);

  readonly profile = this.portfolioData.profile;
}
