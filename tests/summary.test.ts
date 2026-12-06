import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from 'obsidian-test-mocks/obsidian';
import BasesLinkGraphPlugin from '../src/main';
import { analyzeGraph, buildGraph, toGraphSummary, type NodeInput } from '../src/graph';
import manifest from '../manifest.json';

afterEach(() => {
	vi.restoreAllMocks();
});

const rows: NodeInput[] = [
	{ id: 'Projects/Hub.md', label: 'Hub', links: { 'Projects/Alpha.md': 1, 'Projects/Beta.md': 1, 'Projects/Gamma.md': 1 } },
	{ id: 'Projects/Alpha.md', label: 'Alpha', links: { 'Projects/Beta.md': 1 } },
	{ id: 'Projects/Beta.md', label: 'Beta', links: {} },
	{ id: 'Projects/Gamma.md', label: 'Gamma', links: {} },
	{ id: 'Standalone/Orphan.md', label: 'Orphan', links: {} },
	{ id: 'Side/PairA.md', label: 'PairA', links: { 'Side/PairB.md': 1 } },
	{ id: 'Side/PairB.md', label: 'PairB', links: {} },
];

describe('analyzeGraph', () => {
	it('returns zeroes for an empty graph', () => {
		const g = buildGraph([]);
		expect(analyzeGraph(g)).toEqual({
			noteCount: 0,
			subNodeCount: 0,
			linkEdgeCount: 0,
			sharedEdgeCount: 0,
			clusterCount: 0,
			largestClusterSize: 0,
			orphanCount: 0,
			avgDegree: 0,
			density: 0,
			topHubs: [],
		});
	});

	it('counts clusters, orphans, density, average degree, and top hubs accurately', () => {
		const g = buildGraph(rows);
		const m = analyzeGraph(g, 3);
		expect(m.noteCount).toBe(7);
		expect(m.subNodeCount).toBe(0);
		expect(m.linkEdgeCount).toBe(5);
		expect(m.sharedEdgeCount).toBe(0);
		// Clusters: {Hub, Alpha, Beta, Gamma} (size 4), {PairA, PairB} (size 2), {Orphan} (size 1)
		expect(m.clusterCount).toBe(3);
		expect(m.largestClusterSize).toBe(4);
		expect(m.orphanCount).toBe(1);
		// Unique undirected edges = 5 => totalDegree = 10 => avgDegree = 10/7 = 1.43, density = 10 / 42 = 0.2381
		expect(m.avgDegree).toBe(1.43);
		expect(m.density).toBe(0.2381);
		expect(m.topHubs).toEqual([
			{ id: 'Projects/Hub.md', label: 'Hub', degree: 3 },
			{ id: 'Projects/Alpha.md', label: 'Alpha', degree: 2 },
			{ id: 'Projects/Beta.md', label: 'Beta', degree: 2 },
		]);
	});

	it('maps heading sub-node edges back to owning notes and counts sub-nodes separately', () => {
		const headingRows: NodeInput[] = [
			{
				id: 'Book.md',
				label: 'Book',
				links: {},
				headings: [{ heading: 'Chapter 1', level: 1, line: 0 }],
				refs: [],
			},
			{
				id: 'Review.md',
				label: 'Review',
				links: { 'Book.md': 1 },
				headings: [],
				refs: [{ line: 2, target: 'Book.md', heading: 0, relation: 'body' }],
			},
		];
		const g = buildGraph(headingRows, { headings: 'linked' });
		const m = analyzeGraph(g);
		expect(m.noteCount).toBe(2);
		expect(m.subNodeCount).toBe(1);
		expect(m.clusterCount).toBe(1);
		expect(m.largestClusterSize).toBe(2);
		expect(m.orphanCount).toBe(0);
		expect(m.density).toBe(1);
	});

	it('counts shared-property edges alongside link edges', () => {
		const propRows: NodeInput[] = [
			{ id: 'A.md', label: 'A', links: {}, props: { team: 'Core' } },
			{ id: 'B.md', label: 'B', links: {}, props: { team: 'Core' } },
		];
		const g = buildGraph(propRows, { sharedProps: ['team'] });
		const m = analyzeGraph(g);
		expect(m.linkEdgeCount).toBe(0);
		expect(m.sharedEdgeCount).toBe(1);
		expect(m.clusterCount).toBe(1);
		expect(m.orphanCount).toBe(0);
	});
});

describe('toGraphSummary', () => {
	it('returns empty string for an empty graph', () => {
		expect(toGraphSummary(buildGraph([]))).toBe('');
	});

	it('formats a readable Markdown report with wikilinked top hubs', () => {
		const g = buildGraph(rows);
		const md = toGraphSummary(g, 'Team notes', 2);
		expect(md).toContain('## Team notes summary');
		expect(md).toContain('- Notes: 7');
		expect(md).toContain('- Link edges: 5');
		expect(md).toContain('- Clusters: 3 (largest 4)');
		expect(md).toContain('- Orphans: 1');
		expect(md).toContain('- Average degree: 1.43');
		expect(md).toContain('- Density: 0.24');
		expect(md).toContain('### Top hubs');
		expect(md).toContain('- [[Projects/Hub]] (3 connections)');
		expect(md).toContain('- [[Projects/Alpha]] (2 connections)');
	});

	it('omits top hubs section when all notes are orphans', () => {
		const g = buildGraph([
			{ id: 'One.md', label: 'One', links: {} },
			{ id: 'Two.md', label: 'Two', links: {} },
		]);
		const md = toGraphSummary(g);
		expect(md).toContain('- Orphans: 2');
		expect(md).not.toContain('### Top hubs');
	});
});

describe('BasesLinkGraphPlugin.copySummary', () => {
	it('copies the Markdown summary to the clipboard for any user', async () => {
		const app = App.createConfigured__({ files: {} });
		const plugin = new BasesLinkGraphPlugin(app as never, manifest as never);
		const writeText = vi.fn().mockResolvedValue(undefined);
		Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });

		const g = buildGraph(rows);
		const fakeView = { graph: g, config: { name: 'Projects' } };
		expect(await plugin.copySummary(fakeView as never)).toBe(true);
		expect(writeText).toHaveBeenCalledTimes(1);
		expect(writeText.mock.calls[0]?.[0]).toContain('## Projects summary');
		expect(writeText.mock.calls[0]?.[0]).toContain('- [[Projects/Hub]] (3 connections)');

		const emptyView = { graph: buildGraph([]), config: { name: 'Empty' } };
		expect(await plugin.copySummary(emptyView as never)).toBe(false);
	});

	it('registers the copy-summary command on onload', async () => {
		const app = App.createConfigured__({ files: {} });
		const plugin = new BasesLinkGraphPlugin(app as never, manifest as never);
		const commands: Array<{ id: string; name: string }> = [];
		plugin.addCommand = ((cmd: { id: string; name: string }) => {
			commands.push(cmd);
			return cmd;
		}) as never;
		await plugin.onload();
		expect(commands.some((c) => c.id === 'copy-summary')).toBe(true);
		plugin.onunload();
	});
});
