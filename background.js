// Chrome n'injecte les content scripts que dans les pages chargées après l'installation :
// on les ajoute aux onglets déjà ouverts pour ne pas avoir à tout recharger.
chrome.runtime.onInstalled.addListener(async () => {
  const tabs = await chrome.tabs.query({ url: ['http://*/*', 'https://*/*', 'file:///*'] });

  for (const tab of tabs) {
    chrome.scripting
      .executeScript({ target: { tabId: tab.id }, files: ['content.js'] })
      .catch(() => {});
  }
});
