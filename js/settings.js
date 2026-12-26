// Backup, offline use and the small print. Reached from the Progress page.
import { h } from './dom.js';
import { show } from './frame.js';
import { tabBar } from './nav.js';
import { state, setChoice, clearFlags, unhushAll, hush } from './store.js';
import { play } from './sound.js';
import { sync, watchSync, connect, disconnect, saveNow, settle, KEY_PAGE, REPO } from './sync.js';
import { CHATS } from '../data/chats.js';
import { chatId } from './heard.js';
import { choices } from './study.js';
import { status, onOffline, useUpdate } from './offline.js';
import { voices, onVoices, speakButton, SPEEDS } from './voice.js';
import { CREDIT } from '../data/topics/bible.js';

const button = (text, onclick, cls = 'second') => h('button', { class: cls, type: 'button', onclick }, text);

const count = (n, thing) => `${n} ${thing}${n === 1 ? '' : 's'}`;
const when = (t) => { const d = new Date(t), today = d.toDateString() === new Date().toDateString(); return `${today ? 'today' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })} at ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`; };
const PROBLEM = {
  key: 'GitHub did not accept the key. It may have been mistyped, or removed on GitHub. Make a new one and paste it here.',
  access: `That key cannot open ${REPO}. Make one that is allowed to use that repository, with Contents set to read and write.`,
  public: `${REPO} is public, so anyone could read your progress. Make it private on GitHub first.`,
  offline: 'No signal. Your progress is on this phone and will be copied when you are back online.',
  unreadable: 'The saved copy could not be read, so nothing was changed. Older copies are still in the history on GitHub.',
  other: 'GitHub could not be reached properly. The app will try again.',
};

/** Automatic saving: set up once, then it looks after itself. */
function savingCard() {
  const box = h('section', { class: 'card' });
  const draw = () => {
    const title = h('h2', {}, 'Automatic saving'), problem = PROBLEM[sync.problem] && h('p', { class: 'note', role: 'status' }, PROBLEM[sync.problem]);
    if (!sync.owner) { box.replaceChildren(title, h('p', {}, 'This starts once you use the app from its own web address. For now, progress stays in this browser.')); return; }
    if (sync.clash) {
      const side = (name, s) => h('p', {}, h('b', {}, `${name}: `), `${count(s.points, 'point')} to spend, ${count(s.lessons, 'lesson')}, ${count(s.words, 'word')} met`);
      box.replaceChildren(title, h('p', {}, 'This phone and the saved copy have both changed. Which one should carry on?'), side('This phone', sync.clash.mine), side('Saved copy', sync.clash.theirs),
        h('div', { class: 'either' }, button('This phone', () => settle('mine')), button('Saved copy', () => settle('theirs'))), h('p', { class: 'note' }, 'The other one stays in the history on GitHub if it was ever saved there.'));
      return;
    }
    if (sync.on) {
      box.replaceChildren(...[title, h('p', {}, 'On. After you study, your progress is copied to your private GitHub storage. A new phone brings it back by itself.'),
        h('p', { role: 'status' }, sync.busy ? 'Saving…' : sync.at ? `Last saved ${when(sync.at)}.${sync.waiting ? ' Newer changes are waiting to be saved.' : ''}` : 'Nothing saved yet.'), problem,
        h('div', { class: 'either' }, button('Save now', saveNow), button('Turn off', disconnect))].filter(Boolean));
      return;
    }
    const input = h('input', { type: 'password', class: 'key-box', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'Paste the key here', 'aria-label': 'GitHub key' });
    const go = button('Turn on', async () => { if (!input.value.trim()) return; go.disabled = true; go.textContent = 'Checking…'; await connect(input.value.trim()); }, 'second');
    box.replaceChildren(...[title, h('p', {}, 'Set this up once and your progress is copied to your private GitHub storage after you study. It comes back by itself on a new phone.'),
      h('ol', {}, h('li', {}, h('a', { href: KEY_PAGE(), target: '_blank', rel: 'noopener noreferrer' }, 'Open GitHub’s key page'), '. Most of it is filled in.'),
        h('li', {}, 'Under Repository access, choose “Only select repositories” and pick ', h('b', {}, REPO), '.'), h('li', {}, 'Tap Generate token, then copy it.'), h('li', {}, 'Paste it below.')),
      input, go, problem, h('p', { class: 'note' }, 'The key stays on this phone. Set up this way, it can open only that one storage space. Do not share it.'),
      h('p', { class: 'note' }, `This part is only for ${sync.owner}, who made this café. Visitors do not need it: your progress stays on your own device, where nobody else can see it.`)].filter(Boolean));
  };
  draw();
  const stop = watchSync(() => { if (box.isConnected) draw(); else stop(); });
  return box;
}

const HOW_OFTEN = [['some', 'Now and then'], ['often', 'Often'], ['rare', 'Rarely'], ['never', 'Only when I tap']];
const OFTEN_MEANS = { often: 'At most one every 3 minutes.', some: 'At most one every 10 minutes.', rare: 'At most one every 30 minutes.', never: 'The café stays quiet until you tap someone.' };

function chatsCard() {
  const box = h('section', { class: 'card' });
  const draw = () => {
    const known = CHATS.filter((c) => state.hushed.includes(chatId(c)));
    box.replaceChildren(...[h('h2', {}, 'Café chats'),
      choices('chips', 'How often chats come up', HOW_OFTEN, state.chatty, (id) => { setChoice('chatty', id); draw(); }), h('p', {}, OFTEN_MEANS[state.chatty]), h('p', {}, `${count(state.loved.length, 'chat')} hearted, ${state.hushed.length} closed. Hearted ones may come back. Closed ones never do, unless you ask.`),
      known.length > 0 && h('ul', { class: 'closed-chats' }, known.map((c) => h('li', {}, h('span', {}, c.lines[0].english), button('Bring back', () => { hush(chatId(c), false); draw(); }, 'chat-meaning')))),
      state.hushed.length > 0 && button('Bring back all closed ones', () => { unhushAll(); draw(); })].filter(Boolean));
  };
  draw();
  return box;
}

const voiceName = (v) => v.name.replace(/\s*[((]?(Japanese|日本語)[^))]*[))]*/i, '').trim() || v.name;
/** Which of the phone's own voices reads aloud, and how fast. */
function voiceCard() {
  const box = h('section', { class: 'card' });
  const draw = () => {
    const all = voices(), used = all.find((v) => v.voiceURI === state.voice) || all[0];
    box.replaceChildren(...(all.length === 0 ? [h('h2', {}, 'Reading aloud'), h('p', {}, 'This device has no Japanese voice for the app to use, so the speaker buttons are hidden.')] : [h('h2', {}, 'Reading aloud'),
      choices('chips', 'Speed', [['natural', 'Natural speed'], ['slow', 'Slower']], state.speed in SPEEDS ? state.speed : 'natural', (id) => { setChoice('speed', id); draw(); }),
      all.length > 1 ? h('div', {}, h('p', {}, 'Voice, the most natural first:'), choices('chips voices', 'Voice', all.map((v) => [v.voiceURI, voiceName(v)]), used.voiceURI, (id) => { setChoice('voice', id); draw(); })) : h('p', {}, `Voice: ${voiceName(used)}`),
      h('div', { class: 'listen' }, speakButton('今日(きょう)は雨(あめ)なので、橋(はし)の近(ちか)くの店(みせ)で飴(あめ)を買(か)いました。', { label: 'Try this voice' })),
      h('p', {}, 'If the voice and the furigana disagree, trust the furigana. Tap the word, then “Voice says it differently?”, and it will read the furigana from then on.'),
      h('p', { class: 'note' }, 'iPhones can download better voices under Settings, Accessibility, Read & Speak (Spoken Content on older versions), Voices, Japanese. Not every downloaded voice is offered to web apps. If a new one shows up here, choose it.')]));
  };
  draw();
  const stop = onVoices(() => { if (box.isConnected) draw(); else stop(); });
  return box;
}

function soundCard() {
  const box = h('section', { class: 'card' });
  const draw = () => box.replaceChildren(h('h2', {}, 'Sounds'),
    choices('chips', 'Sounds for right and wrong answers', [['on', 'On'], ['off', 'Off']], state.sound ? 'on' : 'off', (id) => { setChoice('sound', id === 'on'); play('right'); draw(); }),
    h('p', {}, state.sound ? 'A chime when you are right, a soft note when you are not. They should stay quiet when your phone is on silent.' : 'Lessons are quiet. Reading aloud still works.'));
  draw();
  return box;
}

function offlineCard() {
  const box = h('section', { class: 'card' });
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const draw = () => box.replaceChildren(...[h('h2', {}, 'Using it without a signal'),
    h('p', {}, status.ready ? 'Ready. The whole app is saved on this phone.' : 'Not saved for offline use yet. Open the app once with a signal and give it a minute.'),
    status.update && h('p', {}, 'A newer version is ready. Your progress stays.'), status.update && button('Update now', useUpdate),
    !installed && h('div', {}, h('p', {}, h('b', {}, 'Put it on your Home Screen (iPhone)')), h('ol', {}, h('li', {}, 'Open this page in Safari.'), h('li', {}, 'Tap Share, then Add to Home Screen.'), h('li', {}, 'Open it from the new icon and play from there. Progress in Safari and in the icon are kept separately.')))].filter(Boolean));
  draw();
  const stop = onOffline(() => { if (box.isConnected) draw(); else stop(); });
  return box;
}

function flagCard() {
  const box = h('section', { class: 'card' });
  const draw = (note = '') => box.replaceChildren(...[h('h2', {}, 'Things you flagged'),
    state.flags.length ? h('ul', { class: 'flags', lang: 'ja' }, state.flags.map((f) => h('li', {}, f))) : h('p', {}, 'If something in a lesson looks wrong, tap “Something wrong here?” under the answer and it is listed here.'),
    state.flags.length > 0 && h('div', { class: 'either' }, button('Copy the list', async () => { try { await navigator.clipboard.writeText(state.flags.join('\n')); draw('Copied. Paste it to Claude to have it checked.'); } catch { draw('Copying was not allowed. You can select the text above.'); } }), button('Clear the list', () => { clearFlags(); draw(); })),
    note && h('p', { class: 'note', role: 'status' }, note)].filter(Boolean));
  draw();
  return box;
}

export function settingsPage({ onBack }) {
  show(h('div', { class: 'page settings' },
    h('header', {}, h('h1', {}, 'Settings'), button('Back', onBack, 'back')),
    savingCard(), soundCard(), voiceCard(), chatsCard(), offlineCard(), flagCard(),
    h('section', { class: 'card' }, h('h2', {}, 'About'),
      h('p', {}, 'A personal study app. It has no adverts and no tracking. It only talks to its own address and, if you turn on automatic saving, to GitHub.'),
      h('p', {}, 'Drawings, stories and café lines were made for this app. The Genshin Impact cats are fan art. The app is not connected with HoYoverse.'),
      h('p', { class: 'credit' }, `Bible text: 口語訳 ${CREDIT}`))), tabBar('progress'));
}
