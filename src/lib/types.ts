export type Lang = "ar" | "en";

/** A value provided in both Arabic and English. */
export type Localized<T = string> = Record<Lang, T>;

export type ProjectTrack = "hardware" | "software" | "future";

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: Localized;
}

export interface Project {
  id: string;
  track: ProjectTrack;
  /** Font Awesome (solid) icon class, e.g. "fa-microchip". */
  icon: string;
  badge: Localized;
  status: Localized;
  title: Localized;
  shortDesc: Localized;
  architecture: Localized;
  highlights: Localized<string[]>;
  stack: string[];
  image?: ProjectImage;
  liveUrl?: string;
  /** Path of the project's own page on this site, e.g. "/madar". */
  pagePath?: string;
  /** Published mobile app: its Google Play listing (shows the Play badge and "Live on Google Play"). */
  playStoreUrl?: string;
  /** App icon shown beside the phone screenshots. */
  appIcon?: string;
  /** Portrait phone screenshots, shown in device frames instead of `image`. */
  screens?: ProjectImage[];
}
