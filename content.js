const STORAGE_KEY = 'profileName';

let prefix = '';

const observer = new MutationObserver(apply);

function apply() {
  // Après un rechargement de l'extension, l'ancien script reste dans la page sans
  // accès à l'API : il se retire, sinon il se battrait avec le nouveau pour le titre.
  if (!chrome.runtime?.id) {
    observer.disconnect();
    return;
  }
  if (!prefix) return;

  const title = document.title || location.hostname;
  if (!title.startsWith(prefix)) document.title = prefix + title;
}

function setName(name) {
  const previousPrefix = prefix;
  prefix = name ? `[${name}] ` : '';

  if (previousPrefix && document.title.startsWith(previousPrefix)) {
    document.title = document.title.slice(previousPrefix.length);
  }
  apply();
}

// Les applis web (Claude, Mixpanel…) réécrivent leur titre en cours de route :
// on remet le préfixe à chaque changement, pas une seule fois au chargement.
observer.observe(document.head ?? document.documentElement, {
  childList: true,
  subtree: true,
  characterData: true,
});

chrome.storage.local.get(STORAGE_KEY).then((stored) => setName(stored[STORAGE_KEY]));

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && STORAGE_KEY in changes) setName(changes[STORAGE_KEY].newValue);
});
