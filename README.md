# Bases Link Graph

Bases Link Graph draws the notes that a base selects as a graph. Each note is a node, and each link between two of those notes is an edge.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/bases-link-graph.gif" alt="A base of 30 team notes drawn as a graph, then colored by type, joined by team and narrowed to the notes near one project" width="720">

Pro unlocks all 278+ NoteMods plugins through [$29 lifetime](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) (pay once, own forever) or [$9/mo monthly](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) (cancel anytime, includes every new Bases and MCP release).

## Quick start

Note `A`:

```markdown
See [[B]] and [[C]].
```

Make `B` and `C`. Create a base, or open one. Select the view menu in the base toolbar and add a view of the type "Link graph". Click a node to open its note.

## Features

### The notes of a base as a graph

With "Show notes without links" on, each row becomes one node. Links to notes outside the base are left out. Notes with more links are larger.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/graph.png" alt="Thirty project, person and meeting notes drawn as a graph with their links" width="720">

### Choose the source of links

Set "Draw links from" to "All links" (the default), "Note body" (with embeds) or "Properties". Add names such as `parent` to "Link properties" to select relations. An empty list uses all properties. The filter is saved with each view.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/link-source.png" alt="The team base shows only links from the project property" width="720">

### Arrows and link types

Turn on "Show arrows" to point each link at its target. Hover over a note to see its relations, such as `parent → Rose`. Body links are `body`. Pro colors each relation, with a "Links" legend.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/link-types.png" alt="A family base with parent and friend links: arrows, two link colors and the Links legend" width="720">

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/link-hover.png" alt="Without Pro: arrows and a hover card that lists the parent relations of Tom" width="720">

### Headings and blocks as nodes

Set "Headings and blocks" to "Linked headings and blocks". A link such as `[[Book#Repair]]` or `[[Book#^q1]]` then points to a small node on its note. Embeds, aliases and nested headings count. A link to a missing heading goes to the note.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/headings.png" alt="A book note with its linked headings and a block as small nodes, and the links from a reading log to them" width="720">

"All headings" shows every heading. A body link starts at the heading that holds it, so an image hangs from its chapter. Click a heading node to open the note there.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/all-headings.png" alt="Every heading of the book notes as a node, with the image under the Damage heading" width="720">

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/nested-headings.png" alt="Pro: the chapters nest under the book title heading, with heading levels 1 and 2" width="720">

### Click to open, hover to preview

Click a node to open its note, or Ctrl/Cmd-click for a new tab. Hover to highlight links; hold Ctrl or Cmd to preview. Scroll to zoom, drag to pan or move nodes, and double-click to fit.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/hover.png" alt="The Atlas note hovered: its six links are highlighted and a card shows its name" width="720">

### Trackpad navigation

With "Trackpad navigation" on, a two-finger scroll pans. Pinch, or hold Ctrl or Cmd while scrolling, to zoom.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/trackpad.png" alt="The free trackpad navigation switch in the plugin settings" width="720">

### Live update and embeds

After a link changes, the graph draws again and nodes keep their place. Embed a view with `![[Your base.base#View name]]`.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/embedded.png" alt="The graph embedded in a weekly review note" width="720">

### Graph summary report

Run the command "Copy graph summary as Markdown" while a graph view is open. The plugin computes note and edge counts, connected clusters, largest cluster size, orphan count, average degree, density, and the top connected hub notes as wikilinks, then copies the Markdown report to your clipboard.

### Size and color by a property (Pro)

Set "Size by" and "Color by" in the view options. For "Color by", many numbers become five ranges, and past eight values the rest share one "Other" color.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/size-color.png" alt="Nodes colored by type with a legend, projects sized by hours" width="720">

### Edges from shared values (Pro)

In "Join notes that share", type property names such as `team` or `tags`. A value that more than 12 notes share joins them in a chain.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/shared-values.png" alt="Dashed edges between notes of the same team, next to the solid link edges" width="720">

### Local depth (Pro)

Right-click a node and select "Show only notes near this one". The "Local depth" slider sets the depth. The x on the chip above the graph shows all notes again.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/local-depth.png" alt="Only the Atlas note and its six direct neighbours" width="720">

### Export and saved layouts (Pro)

Use the buttons above the graph or the commands. Exports show the whole graph with labels, and SVG also has the legend. "Reset layout" removes a saved layout.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/export.png" alt="The exported SVG image of the graph with its legend, open in a new tab" width="720">

## Install

1. Open "Settings → Community plugins", select "Browse" and search for "Bases Link Graph".
2. Select "Install" and "Enable". The core plugin "Bases" must be on.

For manual installation, copy the release files into `<vault>/.obsidian/plugins/bases-link-graph/` and enable it. Requires Obsidian 1.13.4 or later.

## Usage

1. Create a base, or open one. Set its filters to select the notes you want to see.
2. Select the view menu in the base toolbar and add a view of the type "Link graph".
3. Open the view options to set labels, links and headings.

## Pro

The command "What Pro adds" shows each with a demo.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-link-graph/HEAD/docs/what-pro.png" alt="The What Pro adds window with a Try it demo" width="720">

- Size by: the node size shows the value of a number property.
- Color by: the node color shows the value of a property, with a legend.
- Color links by relation: each relation gets its own color, with a Links legend.
- Headings hang from their parent heading, and you can hide the headings below a level.

More Pro tools include the following.

- Notes that share a property value get a dashed edge.
- Local depth shows only the notes up to 1 to 5 links away from one note.
- Export the graph to a PNG or an SVG file.
- Save the positions of the nodes in the base file.
- Copy the graph as a Mermaid flowchart diagram to the clipboard.

Sponsor $29 once or $9 a month. When you have paid $29 in total, Pro stays on.

The free version has no note limit. Follow these steps to get Pro.

1. Sponsor through [GitHub Sponsors](https://github.com/sponsors/theluckystrike/sponsorships?tier_id=690565&frequency=one-time&metadata_source=bases-link-graph). A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply.
2. In Obsidian, open the settings of Bases Link Graph and select "Sign in with GitHub".
3. Paste the copied code at github.com/login/device and approve.

When Pro is off, the Pro options stay saved in the base file and the graph ignores them.

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

View options live in the base toolbar and save in the base file.

| Option | What it does |
| --- | --- |
| Labels | When zoomed in, always, or on hover only. |
| Show notes without links | Shows or hides notes with no edge. |
| Draw links from | All links, Note body, or Properties. |
| Link properties | Names of link properties. Empty uses all. Applies only to Properties. |
| Show arrows | Arrowheads at link targets. |
| Headings and blocks | Off, Linked headings and blocks, or All headings. |
| Link length | Distance between linked notes, 20 to 200. |
| Size by (Pro) | A number property for the node size. |
| Color by (Pro) | A property for the node color, with a legend. |
| Join notes that share (Pro) | Property names whose shared values add dashed edges. |
| Local depth (Pro) | How many edges away from the chosen note to show, 0 to 5. |
| Color links by relation (Pro) | A color for each relation, with a "Links" legend. |
| Nest headings under their parent heading (Pro) | A heading hangs from its parent heading. |
| Deepest heading level (Pro) | Hides headings below this level, 1 to 6. |

The settings tab also has "Animate the layout" (on), "Trackpad navigation" (off) and "Live update delay" (100 to 2000 ms, 400 ms).

## FAQ

### How is this different from the core graph view?

The core graph shows the vault or one note. Bases Link Graph uses the filters of a base.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across every NoteMods plugin. After 150 licenses sold, the founding tier is closed. Pick [$29 lifetime](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) to pay once and own all 278+ plugins forever before the next tier moves to $49 and then $79, or start with [$9/mo monthly](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) (cancel anytime) for all 278+ plugins plus every new Bases and MCP release.

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro | $29 once or $9/mo monthly (next lifetime tier $49, then $79) | All Pro features in this plugin and every NoteMods plugin |

Explore the [NoteMods starter vault](https://notemods.com/starter-vault/) or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=bases-link-graph&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, Bases Link Graph makes no network requests. Sign in uses the GitHub device flow. Bases Link Graph sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, Bases Link Graph sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Plugin page: [bases-link-graph](https://notemods.com/plugins/bases-link-graph/).

Report bugs in the issues, with your Obsidian version and a sample base if you can.

## 30-second workflow quickstart

1. Open any `.base` file in Obsidian, click the view menu in the base toolbar, and add a "Link graph" view.
2. Open the view options to set "Draw links from" (All links, Note body, or Properties) and turn on "Show arrows" for direction.
3. Hover a node to inspect its relations, click to open the note, or double-click empty space to fit the graph.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get $29 lifetime Pro (pay once, own forever)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Start $9/mo monthly Pro (cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team needs a custom Bases view, vault workflow, or internal integration, book [NoteMods Custom](https://notemods.com/custom/) for a $199 tweak, a $999 sprint, or a $9,999 same-day dedicated build. For full Pro access across every NoteMods plugin, [NoteMods Pro](https://notemods.com/pro/) is $9/mo monthly or $29 lifetime.
