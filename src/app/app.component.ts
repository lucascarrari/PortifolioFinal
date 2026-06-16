import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';

import { AboutSectionComponent } from './components/about-section/about-section.component';
import { CertificationsSectionComponent } from './components/certifications-section/certifications-section.component';
import { ContactSectionComponent } from './components/contact-section/contact-section.component';
import { EducationSectionComponent } from './components/education-section/education-section.component';
import { ExperienceSectionComponent } from './components/experience-section/experience-section.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { ProfessionalTimelineSectionComponent } from './components/professional-timeline-section/professional-timeline-section.component';
import { ProjectsSectionComponent } from './components/projects-section/projects-section.component';
import { SkillsSectionComponent } from './components/skills-section/skills-section.component';
import { TechnologiesSectionComponent } from './components/technologies-section/technologies-section.component';
import { SeoService } from './core/services/seo.service';
import { PortfolioDataService } from './services/portfolio-data.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroSectionComponent,
    AboutSectionComponent,
    SkillsSectionComponent,
    ProjectsSectionComponent,
    ExperienceSectionComponent,
    EducationSectionComponent,
    CertificationsSectionComponent,
    TechnologiesSectionComponent,
    ProfessionalTimelineSectionComponent,
    ContactSectionComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements OnInit {
  private readonly portfolioData = inject(PortfolioDataService);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.apply(this.portfolioData.profile().seo);
  }
}
