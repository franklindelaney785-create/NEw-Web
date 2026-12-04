import type { ArticleItem, ArticleTopic, EpisodeCategory, EpisodeItem } from '../data/showData';

export interface BookingFormInput {
  name: string;
  email: string;
  organization: string;
  serviceType: 'Emcee' | 'Fishing Seminars' | 'Public Speaking' | 'Show Appearance';
  eventDate: string;
  location: string;
  details: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: 'General Question' | 'Be a Guest on the Show' | 'Sponsor / Partner' | 'Fish Story';
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function filterEpisodes(
  episodes: EpisodeItem[],
  category: EpisodeCategory,
  searchQuery = ''
): EpisodeItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return episodes.filter((ep) => {
    const matchesCategory = category === 'All' || ep.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      ep.title.toLowerCase().includes(normalizedQuery) ||
      ep.proName.toLowerCase().includes(normalizedQuery) ||
      ep.water.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function filterArticles(
  articles: ArticleItem[],
  topic: ArticleTopic,
  searchQuery = ''
): ArticleItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return articles.filter((article) => {
    const matchesTopic = topic === 'All' || article.topic === topic;
    if (!matchesTopic) return false;
    if (!normalizedQuery) return true;
    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.preview.toLowerCase().includes(normalizedQuery) ||
      article.topic.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function validateBookingForm(input: BookingFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!input.email.trim() || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.location.trim()) {
    errors.location = 'Please provide the event city or venue.';
  }
  if (!input.details.trim() || input.details.trim().length < 10) {
    errors.details = 'Tell us a bit about your event (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm(input: ContactFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!input.email.trim() || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateNewsletterEmail(email: string): ValidationResult {
  const errors: Record<string, string> = {};
  if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Enter a valid email address to subscribe.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
