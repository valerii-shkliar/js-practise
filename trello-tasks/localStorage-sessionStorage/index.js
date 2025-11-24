const body = document.body;
const switcherSettingsContainer = document.querySelector('.switcher-settings-container');
const resetStorageBtn = document.querySelector('.reset-container button.reset-storage');
const inputLightTheme = document.querySelector('.switch-them input#light');
const inputDarkTheme = document.querySelector('.switch-them input#dark');
const inputLanguageEnglish = document.querySelector('.switch-language input#english');
const inputLanguagePolish = document.querySelector('.switch-language input#polish');
const SWITCH_THEM_INPUT_SELECTOR = '.switch-them input';
const SWITCH_LANGUAGE_INPUT_SELECTOR = '.switch-language input';
const LIGHT_THEME_CLASS = 'light-theme';
const DARK_THEME_CLASS = 'dark-theme';
const isAvailableLocalStorage = storageAvailable('localStorage');

resetStorageBtn.addEventListener('click', onResetStorageBtnClick);
switcherSettingsContainer.addEventListener('change', onSwitcherSettingsContainerChange);
window.addEventListener('storage', onWindowStorage);

isAvailableLocalStorage && init();

function init() {
  const userSettings = getDataFromLocalStorage('userSettings');

  if (!userSettings) {
    setDataToLocalStorage('userSettings', getUserSettings());
  } else {
    applyUserSettings(userSettings);
  }
}

function onResetStorageBtnClick() {
  isAvailableLocalStorage && clearLocalStorageByKey('userSettings');
}

function onSwitcherSettingsContainerChange(e) {
  if (e.target.matches(SWITCH_THEM_INPUT_SELECTOR)) {
    const newUserSettings = getDataFromLocalStorage('userSettings');

    if (newUserSettings) {
      newUserSettings.theme = e.target.id;
      setDataToLocalStorage('userSettings', newUserSettings);
    }
    setTheme(e.target.id);
  }

  if (e.target.matches(SWITCH_LANGUAGE_INPUT_SELECTOR)) {
    const newUserSettings = getDataFromLocalStorage('userSettings');

    if (newUserSettings) {
      newUserSettings.language = e.target.id;
      setDataToLocalStorage('userSettings', newUserSettings);
    }
    setLanguage(e.target.id);
  }
}

function onWindowStorage(e) {
  if (e.key !== 'userSettings') return;
  const userSettings = JSON.parse(e.newValue);

  applyUserSettings(userSettings);
}

function setDataToLocalStorage(key, value) {
  try {
    isAvailableLocalStorage && localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    if (e.name === 'QuotaExceededError') {
      console.log('You achieve limit of Local Storage');
      return;
    }
    console.log('Error: ', e.message);
  }
}

function getDataFromLocalStorage(key) {
  if (isAvailableLocalStorage) {
    return JSON.parse(localStorage.getItem(key));
  }
}

function setTheme(theme) {
  switch (theme) {
    case 'light':
      body.classList.remove(DARK_THEME_CLASS);
      inputLightTheme.checked = true;
      break;

    case 'dark':
      body.classList.add(DARK_THEME_CLASS);
      inputDarkTheme.checked = true;
      break;

    default:
      console.log('Theme is not defined');
  }
}

function setLanguage(language) {
  switch (language) {
    case 'english':
      applyLanguage(language);
      inputLanguageEnglish.checked = true;
      break;

    case 'polish':
      applyLanguage(language);
      inputLanguagePolish.checked = true;
      break;

    default:
      console.log('Language is not defined');
  }
}

function getUserSettings() {
  return {
    theme: 'light',
    language: 'english',
  };
}

function applyUserSettings(settings) {
  setTheme(settings?.theme);
  setLanguage(settings?.language);
}

function applyLanguage(language) {
  console.log('applyLanguage');
}

function storageAvailable(type) {
  let storage;
  try {
    storage = window[type];
    const x = '__storage_test__';
    storage.setItem(x, x);
    storage.removeItem(x);
    return true;
  } catch (e) {
    return (
      e instanceof DOMException &&
      e.name === 'QuotaExceededError' &&
      storage &&
      storage.length !== 0
    );
  }
}

function clearLocalStorageByKey(key) {
  localStorage.removeItem(key);
}
