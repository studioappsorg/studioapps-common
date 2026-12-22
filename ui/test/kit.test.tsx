import { test } from 'node:test';
import assert from 'node:assert/strict';
import { render } from 'preact-render-to-string';
import {
  clampWidth, CONTENT_MIN, EmptyState, inSection, LockedField, Notice, PANEL_LIMITS, SettingsGate, settingsItem,
  settingsReason, StatusDot, Toolbar, Button, VERSION, configureUi, Pager, Steps, tabAt, Tabs, AppIcon,
} from '../src/index';

test('inSection: home only matches itself; sections match their sub-pages', () => {
  assert.equal(inSection('/', '/'), true);
  assert.equal(inSection('/people', '/'), false);
  assert.equal(inSection('/people/usr_1', '/people'), true);
  assert.equal(inSection('/peoples', '/people'), false);
  assert.equal(inSection('/teams', '/people', ['/teams']), true);
});

test('clampWidth keeps panels within limits and leaves the page its room', () => {
  assert.equal(clampWidth('left', 100, 320, 2000), PANEL_LIMITS.left[0]);
  assert.equal(clampWidth('left', 9999, 320, 4000), PANEL_LIMITS.left[1]);
  const total = 1400;
  const left = clampWidth('left', 520, 320, total);
  assert.ok(left + 320 + CONTENT_MIN + 12 <= total || left === PANEL_LIMITS.left[0]);
});

test('settings reason names who to ask', () => {
  assert.equal(settingsReason('Sam Lee'), 'Only owners can change settings. Ask Sam Lee.');
  assert.match(settingsReason(null), /Ask your account owner/);
  assert.deepEqual(settingsItem('/settings', true), { href: '/settings', label: 'Settings' });
  assert.equal(settingsItem('/settings', false, 'Sam').disabled, settingsReason('Sam'));
});

test('toolbar: disabled items show, greyed, with the reason; current section is marked', () => {
  const html = render(
    <Toolbar brand={<b>Hub</b>} path="/people/usr_1"
             items={[{ href: '/', label: 'Home' }, { href: '/people', label: 'People', count: 3 }, settingsItem('/business', false, 'Sam')]} />,
  );
  assert.match(html, /aria-disabled="true"[^>]*>Settings/);
  assert.match(html, /Ask Sam\./);
  assert.match(html, /aria-current="page"[^>]*>People/);
  assert.match(html, /3 waiting/);
  assert.doesNotMatch(html, /href="\/business"/);
});

test('SettingsGate hides the screen from people who cannot change settings', () => {
  assert.doesNotMatch(render(<SettingsGate allowed={false} owner="Sam"><p>secret</p></SettingsGate>), /secret/);
  assert.match(render(<SettingsGate allowed><p>secret</p></SettingsGate>), /secret/);
});

test('LockedField: two lock styles, both disable what is inside', () => {
  const owner = render(<LockedField lock="owner"><input /></LockedField>);
  assert.match(owner, /<fieldset[^>]*disabled/);
  assert.match(owner, /Only owners can change this/);
  const hub = render(<LockedField lock={{ hub: '/business' }}><input /></LockedField>);
  assert.match(hub, /href="\/business"/);
  assert.match(hub, /Change in StudioHub/);
  assert.equal(render(<LockedField lock={null}><input /></LockedField>), '<input/>');
});

test('empty states carry their next step; notices their action; status has a word', () => {
  assert.match(render(<EmptyState title="No apps yet" action={<Button variant="primary">Add your first app</Button>} />), /Add your first app/);
  assert.match(render(<Notice tone="error" action={<Button>Try again</Button>}>Couldn't save.</Notice>), /role="alert"/);
  assert.match(render(<StatusDot status="down" label="Not responding" />), /Not responding/);
});

test('tabs: the address picks the tab, links carry the base path, and only an opened tab is drawn', () => {
  const hrefs = ['/settings', '/settings/email', '/people/1?tab=apps'];
  assert.equal(tabAt(hrefs, '/settings/email'), '/settings/email');
  assert.equal(tabAt(hrefs, '/settings/email?saved=1'), '/settings/email');
  assert.equal(tabAt(hrefs, '/people/1?tab=apps'), '/people/1?tab=apps');
  assert.equal(tabAt(hrefs, '/elsewhere'), '/settings');
  configureUi({ basePath: '/ledger' });
  const html = render(<Tabs label="Settings" address="/settings/email" tabs={[['/settings', 'Business', () => <p>one</p>], ['/settings/email', 'Email', () => <p>two</p>]]} />);
  configureUi({ basePath: '' });
  assert.match(html, /href="\/ledger\/settings\/email"[^>]*aria-current="page"/);
  assert.match(html, /two/);
  assert.doesNotMatch(html, /one/);
});

test('pager: nothing for one page; back and next stop at the ends', () => {
  const at = (page: number, pages: number) => render(<Pager page={page} pages={pages} total={30} onPage={() => undefined} />);
  assert.equal(at(0, 1), '');
  assert.match(at(0, 3), /disabled[^>]*>‹ Back/);
  assert.match(at(2, 3), /disabled[^>]*>Next ›/);
  assert.match(at(1, 3), /30 in all/);
});

test('steps not reached yet cannot be opened; an unknown app shows its letter', () => {
  assert.equal(render(<Steps label="Parts" steps={['When', 'Then', 'Finish']} at={0} reached={0} onStep={() => undefined} />).match(/disabled/g)?.length, 2);
  assert.match(render(<AppIcon slug="ledger" name="Ledger" />), /<svg/);
  assert.match(render(<AppIcon slug="other" name="other" />), />O</);
});

test('version', () => assert.equal(VERSION, '0.9.0'));

test('fit to screen: scales to the window within 80% and 140%; phones and set sizes', async () => {
  const { zoomFor, DESIGN } = await import('../src/fit');
  assert.equal(zoomFor(0, DESIGN.width, DESIGN.height), 1);
  assert.equal(zoomFor(0, 1366, 768), 0.85);   // small laptop
  assert.equal(zoomFor(0, 1920, 1080), 1.2);   // full HD
  assert.equal(zoomFor(0, 2560, 1440), 1.4);   // capped
  assert.equal(zoomFor(0, 1024, 600), 0.8);    // floored
  assert.equal(zoomFor(0, 760, 1000), 1);      // a phone keeps its own size
  assert.equal(zoomFor(115, 1920, 1080), 1.15);
  assert.equal(zoomFor(90, 390, 844), 0.9);    // a set size applies everywhere
  // Scaled up, the app is never narrower than it's designed for, so the side panels still fit.
  for (const w of [1400, 1500, 1700, 1920, 2200, 3000]) for (const h of [800, 900, 1100, 1440]) {
    const z = zoomFor(0, w, h);
    if (z > 1) assert.ok(w / z >= DESIGN.width - 1, `${w}x${h}`);
  }
});

test('ToolRail: one button per part, the current one marked, counts shown', async () => {
  const { ToolRail, Workspace } = await import('../src/index');
  configureUi({ basePath: '/inbox' });
  const html = render(<ToolRail items={[
    { href: '/mail', label: 'Mail', icon: '✉', count: 3, active: true },
    { href: '/calendar', label: 'Calendar', icon: '📅' },
  ]} />);
  assert.match(html, /href="\/inbox\/mail"[^>]*aria-current="page"/);
  assert.match(html, /href="\/inbox\/calendar"/);
  assert.match(html, />3</);
  configureUi({ basePath: '' });
  const page = render(<Workspace left={{ title: 'Folders', body: 'f' }} right={{ title: 'How to', body: 'h' }}
                                 rail={<ToolRail items={[]} />}><main>page</main></Workspace>);
  assert.doesNotMatch(page, /How to/);
  assert.match(page, /ui-rail/);
});
