import { describe, expect, it } from 'vitest';
import { Setting } from 'obsidian-test-mocks/obsidian';
import {
	PRO_ACTIVATE_NOTE,
	PRO_BRAT_CTA_TEXT,
	PRO_COMPARE_CTA_TEXT,
	PRO_GO_BASE_URL,
	PRO_MONTHLY_CHECKOUT_URL,
	PRO_SPONSOR_CHECKOUT_URL,
	PRO_VALUE_CTA_TEXT,
	PRO_VALUE_HEADLINE,
	PRO_VALUE_LIFETIME_ARIA_LABEL,
	PRO_VALUE_MONTHLY_ARIA_LABEL,
	PRO_VALUE_MONTHLY_CTA_TEXT,
	proValueCardSettingItem,
	proValueCardUrl,
	renderProValueCard,
} from '../src/license/pro-value-card';
import { PRO_VALUE_FEATURES } from '../src/settings';

describe('pro-value-card', () => {
	it('keeps pricing constants, checkout URLs, and 278+ catalog headline intact', () => {
		expect(PRO_VALUE_HEADLINE).toBe(
			'One $29 lifetime payment or $9/mo monthly unlocks Pro across 278+ NoteMods plugins',
		);
		expect(PRO_VALUE_CTA_TEXT).toBe('Unlock $29 lifetime Pro');
		expect(PRO_VALUE_MONTHLY_CTA_TEXT).toBe('Start $9/mo monthly Pro');
		expect(PRO_BRAT_CTA_TEXT).toBe('Install 141+ Bases and MCP plugins via BRAT');
		expect(PRO_SPONSOR_CHECKOUT_URL).toBe(
			'https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time',
		);
		expect(PRO_MONTHLY_CHECKOUT_URL).toBe(
			'https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring',
		);
		expect(PRO_GO_BASE_URL).toBe('https://notemods.com/pro/go');
		expect(PRO_VALUE_FEATURES).toHaveLength(3);
	});

	it('renders both $29 lifetime (690565) and $9/mo monthly (690564) links with aria-labels, proFeatures list, /pro/go compare link, and activation note', () => {
		const container = document.createElement('div');
		const card = renderProValueCard(container, {
			pluginId: 'bases-link-graph',
			surface: 'settings',
			proFeatures: PRO_VALUE_FEATURES,
		});

		const primary = card.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-primary');
		expect(primary).not.toBeNull();
		expect(primary?.getAttribute('href')).toBe(PRO_SPONSOR_CHECKOUT_URL);
		expect(primary?.getAttribute('href')).toContain('tier_id=690565');
		expect(primary?.textContent).toBe('Unlock $29 lifetime Pro');
		expect(primary?.getAttribute('aria-label')).toBe(PRO_VALUE_LIFETIME_ARIA_LABEL);

		const monthly = card.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-monthly');
		expect(monthly).not.toBeNull();
		expect(monthly?.getAttribute('href')).toBe(PRO_MONTHLY_CHECKOUT_URL);
		expect(monthly?.getAttribute('href')).toContain('tier_id=690564');
		expect(monthly?.textContent).toBe('Start $9/mo monthly Pro');
		expect(monthly?.getAttribute('aria-label')).toBe(PRO_VALUE_MONTHLY_ARIA_LABEL);

		const compare = card.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta');
		expect(compare).not.toBeNull();
		expect(compare?.getAttribute('href')).toBe(proValueCardUrl('bases-link-graph', 'settings'));
		expect(compare?.textContent).toBe(PRO_COMPARE_CTA_TEXT);

		const items = Array.from(card.querySelectorAll<HTMLLIElement>('ul.pf-pro-value-card-features li')).map((li) => li.textContent);
		expect(items).toEqual(PRO_VALUE_FEATURES);

		const activate = card.querySelector<HTMLParagraphElement>('p.pf-pro-value-card-activate');
		expect(activate?.textContent).toBe(PRO_ACTIVATE_NOTE);
	});

	it('omits the feature list when proFeatures is not provided', () => {
		const container = document.createElement('div');
		const card = renderProValueCard(container, { pluginId: 'bases-link-graph' });
		expect(card.querySelector('ul.pf-pro-value-card-features')).toBeNull();
	});

	it('renders the setting item with both $29 lifetime and $9/mo monthly CTAs and aria-labels', () => {
		const container = document.createElement('div');
		const setting = new Setting(container);
		const item = proValueCardSettingItem({
			pluginId: 'bases-link-graph',
			surface: 'settings',
			proFeatures: PRO_VALUE_FEATURES,
		});
		if ('render' in item && typeof item.render === 'function') {
			item.render(setting as never);
		}
		const primary = setting.controlEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-primary');
		expect(primary?.getAttribute('href')).toBe(PRO_SPONSOR_CHECKOUT_URL);
		expect(primary?.textContent).toBe('Unlock $29 lifetime Pro');
		expect(primary?.getAttribute('aria-label')).toBe(PRO_VALUE_LIFETIME_ARIA_LABEL);

		const monthly = setting.controlEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-monthly');
		expect(monthly?.getAttribute('href')).toBe(PRO_MONTHLY_CHECKOUT_URL);
		expect(monthly?.textContent).toBe('Start $9/mo monthly Pro');
		expect(monthly?.getAttribute('aria-label')).toBe(PRO_VALUE_MONTHLY_ARIA_LABEL);

		const compare = setting.controlEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta');
		expect(compare?.getAttribute('href')).toBe('https://notemods.com/pro/go?p=bases-link-graph&s=settings');
		expect(compare?.textContent).toBe('Compare all 278+ Pro plugins');

		const items = Array.from(setting.descEl.querySelectorAll<HTMLLIElement>('ul.pf-pro-value-card-features li')).map((li) => li.textContent);
		expect(items).toEqual(PRO_VALUE_FEATURES);

		const activate = setting.descEl.querySelector<HTMLParagraphElement>('p.pf-pro-value-card-activate');
		expect(activate?.textContent).toBe('Activate instantly with GitHub sign-in below after sponsoring. No license keys to copy.');
	});
});
