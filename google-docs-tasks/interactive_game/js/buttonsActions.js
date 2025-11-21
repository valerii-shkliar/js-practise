import { DISABLE_CLASS } from './selectors.js';

export function disableButton(el) {
  el.disabled = true;
  el.classList.add(DISABLE_CLASS);
}

export function activeButton(el) {
  el.disabled = false;
  el.classList.remove(DISABLE_CLASS);
}
