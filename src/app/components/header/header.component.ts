import { DOCUMENT } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';

import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent implements AfterViewInit {
  private readonly document = inject(DOCUMENT);
  private readonly portfolioData = inject(PortfolioDataService);

  readonly profile = this.portfolioData.profile;
  readonly isMenuOpen = signal(false);
  readonly activeSection = signal('inicio');

  ngAfterViewInit(): void {
    queueMicrotask(() => this.updateActiveSection());
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateActiveSection();
  }

  toggleMenu(): void {
    this.isMenuOpen.update((value) => !value);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  private updateActiveSection(): void {
    const sections = this.profile()
      .navigation.map((item) => this.document.getElementById(item.sectionId))
      .filter((section): section is HTMLElement => Boolean(section));

    let current: HTMLElement | undefined;

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 140) {
        current = section;
      }
    }

    this.activeSection.set(current?.id ?? this.profile().navigation[0]?.sectionId ?? 'inicio');
  }
}
