export interface TimelineItem {
  period: string;
  title: string;
  description: string[];
}

export interface ListItem {
  title: string;
  description: string;
  tags?: string[];
  link?: LinkItem;
}

export interface LinkItem {
  label: string;
  url: string;
}

export interface TopData {
  hero: {
    name: string;
    description: string[];
  };
  journey: {
    title: string;
    timeline: TimelineItem[];
  };
  interests: {
    title: string;
    items: ListItem[];
  };
  links: {
    title: string;
    items: LinkItem[];
  };
}
