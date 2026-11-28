const STORAGE_KEY = 'profileName';

const form = document.getElementById('form');
const input = document.getElementById('name');
const status = document.getElementById('status');

chrome.storage.local.get(STORAGE_KEY).then((stored) => {
  input.value = stored[STORAGE_KEY] ?? '';
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = input.value.trim();

  // storage.local et non storage.sync : deux profils connectés au même compte Google
  // partageraient sinon le même nom.
  await chrome.storage.local.set({ [STORAGE_KEY]: name });
  status.textContent = name ? `Les titres commencent par [${name}].` : 'Préfixe retiré.';
});
