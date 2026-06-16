import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { SeoProfile } from '@models/portfolio.models';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  apply(profile: SeoProfile): void {
    this.title.setTitle(profile.title);
    this.meta.updateTag({ name: 'description', content: profile.description });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ property: 'og:title', content: profile.title });
    this.meta.updateTag({ property: 'og:description', content: profile.description });
    this.meta.updateTag({ property: 'og:image', content: profile.image });
    this.meta.updateTag({ property: 'og:url', content: profile.url });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: profile.title });
    this.meta.updateTag({ name: 'twitter:description', content: profile.description });
    this.meta.updateTag({ name: 'twitter:image', content: profile.image });

    this.document.documentElement.lang = 'pt-BR';
  }
}
