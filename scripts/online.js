import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/+esm';

const SUPABASE_URL = 'https://ioomvyzwudxczltfzjic.supabase.co';
const SUPABASE_KEY = 'sb_publishable_wQfqh7fDytBJPBx0cU71Yg_PRJGgp13';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const $ = id => document.getElementById(id);
let signedInProfile = null;

function status(id, message, type = '') {
  const el = $(id);
  el.textContent = message;
  el.className = 'online-status show' + (type ? ' ' + type : '');
}
function clearStatus(id) {
  const el = $(id);
  el.textContent = '';
  el.className = 'online-status';
}
function setBusy(button, busy, label) {
  if (!button.dataset.label) button.dataset.label = button.textContent;
  button.disabled = busy;
  button.textContent = busy ? label : button.dataset.label;
}
function extractCatalog(data) {
  const items = Array.isArray(data) ? data : data && Array.isArray(data.catalog) ? data.catalog : null;
  if (!items || !items.every(item => item && typeof item === 'object' && !Array.isArray(item))) {
    throw new Error('Il JSON deve contenere un array di elementi TUBUK o un backup esportato da TUBUK.');
  }
  return items;
}
function downloadCatalog(username, catalog) {
  const blob = new Blob([JSON.stringify(catalog, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tubuk-' + username + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
function showCatalog(profile) {
  const result = $('searchResult');
  result.hidden = false;
  result.replaceChildren();
  const heading = document.createElement('h3');
  heading.textContent = profile.username;
  const detail = document.createElement('p');
  const count = Array.isArray(profile.catalog) ? profile.catalog.length : 0;
  detail.textContent = (profile.visible && profile.public_display_name ? profile.public_display_name + ' · ' : '') + count + (count === 1 ? ' elemento' : ' elementi');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Scarica catalogo JSON';
  button.addEventListener('click', () => downloadCatalog(profile.username, profile.catalog));
  const actions = document.createElement('div');
  actions.className = 'online-actions';
  actions.append(button);
  result.append(heading, detail, actions);
}
async function searchCatalog(username) {
  clearStatus('searchStatus');
  $('searchResult').hidden = true;
  const clean = username.trim();
  if (!/^[A-Za-z0-9_]{3,24}$/.test(clean)) {
    status('searchStatus', 'Il nome utente deve contenere 3–24 caratteri: lettere, numeri o underscore.', 'error');
    return;
  }
  const { data, error } = await supabase
    .from('profiles')
    .select('username, public_display_name, visible, catalog')
    .eq('username', clean)
    .maybeSingle();
  if (error) {
    status('searchStatus', 'Errore durante la ricerca: ' + error.message, 'error');
    return;
  }
  if (!data) {
    status('searchStatus', 'Nessun catalogo trovato con questo nome utente.', 'error');
    return;
  }
  showCatalog(data);
}
$('searchForm').addEventListener('submit', async event => {
  event.preventDefault();
  await searchCatalog($('searchUsername').value);
});

$('loadDirectory').addEventListener('click', async () => {
  const button = $('loadDirectory');
  setBusy(button, true, 'Caricamento…');
  const directory = $('directory');
  directory.replaceChildren();
  const { data, error } = await supabase
    .from('profiles')
    .select('username, public_display_name, visible')
    .eq('hint', true)
    .order('username')
    .limit(100);
  setBusy(button, false);
  if (error) {
    const p = document.createElement('p');
    p.textContent = 'Impossibile caricare l’elenco: ' + error.message;
    directory.append(p);
    return;
  }
  if (!data.length) {
    const p = document.createElement('p');
    p.textContent = 'Nessun catalogo è attualmente inserito nell’elenco.';
    directory.append(p);
    return;
  }
  data.forEach(profile => {
    const item = document.createElement('button');
    item.type = 'button';
    const name = document.createElement('strong');
    name.textContent = profile.username;
    const sub = document.createElement('small');
    sub.textContent = profile.visible && profile.public_display_name ? profile.public_display_name : 'Catalogo pubblico';
    item.append(name, sub);
    item.addEventListener('click', () => {
      $('searchUsername').value = profile.username;
      searchCatalog(profile.username);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    directory.append(item);
  });
});

$('registerForm').addEventListener('submit', async event => {
  event.preventDefault();
  const button = event.submitter || event.currentTarget.querySelector('button[type="submit"]');
  setBusy(button, true, 'Creazione…');
  clearStatus('registerStatus');
  const email = $('regEmail').value.trim();
  const username = $('regUsername').value.trim();
  const displayName = $('regName').value.trim();
  const password = $('regPassword').value;
  if (!$('registerLegal').checked) { status('registerStatus', 'Devi accettare la nota sul ruolo di TUBUK.', 'error'); setBusy(button, false); return; }
  if (!/^[A-Za-z0-9_]{3,24}$/.test(username)) {
    status('registerStatus', 'Nome utente non valido: usa 3–24 lettere, numeri o underscore.', 'error');
    setBusy(button, false);
    return;
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username,
        display_name: displayName,
        hint: $('regHint').checked,
        visible: $('regVisible').checked,
        terms_version: '2026-12-03-v1'
      }
    }
  });
  setBusy(button, false);
  if (error) {
    status('registerStatus', 'Registrazione non riuscita: ' + error.message, 'error');
    return;
  }
  if (data.session) {
    status('registerStatus', 'Account creato! Il tuo nome utente è @' + username + '. Puoi già accedere alla sezione Aggiorna catalogo.', 'success');
  } else {
    status('registerStatus', 'Account creato. Puoi accedere subito con email e password. Il tuo nome utente è @' + username + '.', 'success');
  } else {
    status('registerStatus', 'Supabase sta ancora richiedendo la conferma email. Per consentire l’accesso immediato occorre disattivare “Confirm email” nelle impostazioni del provider Email del progetto.', 'error');
  }
  $('registerForm').reset();
});

$('loginForm').addEventListener('submit', async event => {
  event.preventDefault();
  const button = event.submitter || event.currentTarget.querySelector('button[type="submit"]');
  setBusy(button, true, 'Accesso…');
  clearStatus('loginStatus');
  const { data, error } = await supabase.auth.signInWithPassword({
    email: $('loginEmail').value.trim(),
    password: $('loginPassword').value
  });
  setBusy(button, false);
  if (error) {
    status('loginStatus', 'Accesso non riuscito: ' + error.message, 'error');
    return;
  }
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, username, catalog, hint, visible')
    .eq('id', data.user.id)
    .single();
  if (profileError) {
    status('loginStatus', 'Account autenticato, ma non riesco a recuperare il profilo: ' + profileError.message, 'error');
    return;
  }
  signedInProfile = profile;
  $('loggedAs').textContent = 'Account: @' + profile.username;
  $('jsonEditor').value = JSON.stringify(profile.catalog, null, 2);
  $('settingHint').checked = profile.hint;
  $('settingVisible').checked = profile.visible;
  $('updateArea').hidden = false;
  status('loginStatus', 'Accesso effettuato. Il catalogo attualmente online è stato caricato nell’editor.', 'success');
});


$('saveVisibilitySettings').addEventListener('click', async () => {
  if (!signedInProfile) return;
  const button = $('saveVisibilitySettings');
  setBusy(button, true, 'Salvataggio…');
  const { error } = await supabase
    .from('profiles')
    .update({
      hint: $('settingHint').checked,
      visible: $('settingVisible').checked,
      updated_at: new Date().toISOString()
    })
    .eq('id', signedInProfile.id);
  setBusy(button, false);
  if (error) {
    status('updateStatus', 'Impossibile aggiornare le preferenze: ' + error.message, 'error');
    return;
  }
  signedInProfile.hint = $('settingHint').checked;
  signedInProfile.visible = $('settingVisible').checked;
  status('updateStatus', 'Preferenze di visibilità aggiornate.', 'success');
});


$('chooseJsonFile').addEventListener('click', () => $('jsonFile').click());
$('loadBrowserCatalog').addEventListener('click', () => {
  try {
    const raw = localStorage.getItem('catalogatore_data');
    if (!raw) throw new Error('Non trovo un catalogo salvato in questo browser. Apri prima TUBUK e salva almeno un elemento.');
    const items = extractCatalog(JSON.parse(raw));
    $('jsonEditor').value = JSON.stringify(items, null, 2);
    status('updateStatus', 'Catalogo locale caricato: ' + items.length + ' elementi. Premi “Aggiorna catalogo online” per pubblicarlo.', 'success');
  } catch (error) {
    status('updateStatus', 'Impossibile caricare il catalogo locale: ' + error.message, 'error');
  }
});
$('jsonFile').addEventListener('change', async event => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const items = extractCatalog(parsed);
    $('jsonEditor').value = JSON.stringify(items, null, 2);
    status('updateStatus', 'Backup caricato: ' + items.length + ' elementi. Premi “Aggiorna catalogo online” per salvare.', 'success');
  } catch (error) {
    status('updateStatus', 'File non valido: ' + error.message, 'error');
  } finally {
    event.target.value = '';
  }
});

$('saveOnlineCatalog').addEventListener('click', async () => {
  if (!signedInProfile) {
    status('updateStatus', 'Effettua prima l’accesso.', 'error');
    return;
  }
  if (!$('updateLegal').checked) { status('updateStatus', 'Devi accettare la nota sul ruolo di TUBUK.', 'error'); return; }
  let catalog;
  try {
    catalog = extractCatalog(JSON.parse($('jsonEditor').value));
  } catch (error) {
    status('updateStatus', 'JSON non valido: ' + error.message, 'error');
    return;
  }
  const button = $('saveOnlineCatalog');
  setBusy(button, true, 'Salvataggio…');
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user || userData.user.id !== signedInProfile.id) {
    setBusy(button, false);
    signedInProfile = null;
    $('updateArea').hidden = true;
    status('updateStatus', 'Sessione non valida. Accedi nuovamente.', 'error');
    return;
  }
  const { error } = await supabase
    .from('profiles')
    .update({ catalog, updated_at: new Date().toISOString(), terms_version: '2026-12-03-v1', terms_accepted_at: new Date().toISOString() })
    .eq('id', signedInProfile.id);
  setBusy(button, false);
  if (error) {
    status('updateStatus', 'Aggiornamento non riuscito: ' + error.message, 'error');
    return;
  }
  signedInProfile.catalog = catalog;
  status('updateStatus', 'Catalogo online aggiornato correttamente (' + catalog.length + ' elementi).', 'success');
});

$('logoutButton').addEventListener('click', async () => {
  await supabase.auth.signOut();
  signedInProfile = null;
  $('updateArea').hidden = true;
  $('loginForm').reset();
  $('jsonEditor').value = '';
  clearStatus('updateStatus');
  status('loginStatus', 'Hai effettuato la disconnessione.', 'success');
});

document.querySelectorAll('.online-tab').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.online-tab').forEach(tab => tab.classList.toggle('active', tab === button));
    document.querySelectorAll('.online-panel').forEach(panel => panel.classList.toggle('active', panel.id === 'panel-' + button.dataset.tab));
  });
});
