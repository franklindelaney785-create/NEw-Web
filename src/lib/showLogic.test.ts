import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES, EPISODES } from '../data/showData';
import {
  filterArticles,
  filterEpisodes,
  validateBookingForm,
  validateContactForm,
  validateNewsletterEmail,
} from './showLogic';

test('filterEpisodes returns all episodes when category is All and query is empty', () => {
  const res = filterEpisodes(EPISODES, 'All', '');
  assert.equal(res.length, EPISODES.length);
});

test('filterEpisodes filters by category and search query case-insensitively', () => {
  const legends = filterEpisodes(EPISODES, 'Legends', '');
  assert.ok(legends.length >= 2);
  assert.ok(legends.every((ep) => ep.category === 'Legends'));

  const shaw = filterEpisodes(EPISODES, 'All', 'grigsby');
  assert.equal(shaw.length, 1);
  assert.equal(shaw[0].proName, 'Shaw Grigsby');
});

test('filterArticles filters by topic and search query', () => {
  const women = filterArticles(ARTICLES, 'Women in Bass', '');
  assert.equal(women.length, 1);
  assert.match(women[0].title, /Women in Bass Fishing/);

  const tips = filterArticles(ARTICLES, 'All', '5 bass');
  assert.equal(tips.length, 1);
});

test('validateBookingForm catches missing fields and passes valid payload', () => {
  const bad = validateBookingForm({
    name: '',
    email: 'invalid-email',
    organization: '',
    serviceType: 'Emcee',
    eventDate: '',
    location: '',
    details: 'short',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.location);
  assert.ok(bad.errors.details);

  const good = validateBookingForm({
    name: 'Travis Miller',
    email: 'travis@lakeozarkbass.org',
    organization: 'Ozark Bass Trail',
    serviceType: 'Fishing Seminars',
    eventDate: '2027-03-14',
    location: 'Osage Beach, MO',
    details: 'Looking for Misty to host our spring angler seminar and Friday night banquet.',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test('validateContactForm and validateNewsletterEmail enforce email and message quality', () => {
  const badContact = validateContactForm({
    name: 'M',
    email: 'bad',
    subject: 'General Question',
    message: 'Hi',
  });
  assert.equal(badContact.valid, false);
  assert.ok(badContact.errors.name);
  assert.ok(badContact.errors.email);
  assert.ok(badContact.errors.message);

  const goodContact = validateContactForm({
    name: 'Sarah Jenkins',
    email: 'sarah@bassclub.com',
    subject: 'Be a Guest on the Show',
    message: 'Would love to invite the crew out to Lake Fork this spring!',
  });
  assert.equal(goodContact.valid, true);

  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('angler@water.com').valid, true);
});
