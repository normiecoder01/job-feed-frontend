export interface Job {
  id: string;
  title: string;
  company: string;
  city: string;
  experience: string;
  posted_on: string;
  url: string;
}

export interface JobFilters {
  city: string;
  q: string;
  fresherOnly: boolean;
  page: number;
}
