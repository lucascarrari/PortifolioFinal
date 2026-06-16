import { computed, Injectable, signal } from '@angular/core';

import { CERTIFICATIONS } from '@data/certifications.data';
import { EDUCATION } from '@data/education.data';
import { EXPERIENCES } from '@data/experience.data';
import { PROFILE } from '@data/profile.data';
import { PROJECTS } from '@data/projects.data';
import { SKILL_GROUPS } from '@data/skills.data';
import { SOCIAL_LINKS } from '@data/social-links.data';

@Injectable({ providedIn: 'root' })
export class PortfolioDataService {
  private readonly profileState = signal(PROFILE);
  private readonly projectsState = signal(PROJECTS);
  private readonly skillsState = signal(SKILL_GROUPS);
  private readonly experiencesState = signal(EXPERIENCES);
  private readonly educationState = signal(EDUCATION);
  private readonly certificationsState = signal(CERTIFICATIONS);
  private readonly socialLinksState = signal(SOCIAL_LINKS);

  readonly profile = this.profileState.asReadonly();
  readonly projects = this.projectsState.asReadonly();
  readonly skillGroups = this.skillsState.asReadonly();
  readonly experiences = this.experiencesState.asReadonly();
  readonly education = this.educationState.asReadonly();
  readonly certifications = this.certificationsState.asReadonly();
  readonly socialLinks = this.socialLinksState.asReadonly();

  readonly featuredProjects = computed(() => this.projects().filter((project) => project.featured));

  readonly projectTechnologies = computed(() =>
    Array.from(new Set(this.projects().flatMap((project) => project.technologies))).sort((first, second) =>
      first.localeCompare(second)
    )
  );
}
