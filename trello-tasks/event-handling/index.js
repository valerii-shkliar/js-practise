const INVALID_CLASS = 'invalid';
const ACTIVE_CLASS = 'active';
const FORM_ITEM_CLASS = 'form-item';
const TOOL_TIP_CLASS = 'tool-tip';
const registrationForm = document.querySelector('.registration-form');
const userInputs = document.querySelectorAll('.registration-form .form-item .user-input');

const toolTipStatus = {
  element: '',
  status: false,
};

const inputsData = {
  name: '',
  email: '',
  password: '',
};

const inputsError = {
  name: '',
  email: '',
  password: '',
};

registrationForm.addEventListener('submit', onRegistrationFormSubmit);
userInputs.forEach((userInput) => {
  userInput.addEventListener('input', onUserInputInput);
  userInput.addEventListener('blur', onUserInputBlur);
  userInput.addEventListener('focus', onUserInputFocus);

  init(userInput);
});

function init(userInput) {
  inputsData[userInput.name] = userInput.value;
}

function onRegistrationFormSubmit(e) {
  e.preventDefault();

  if (isInputsErrorEmpty() && isInputsDataFilled()) {
    sendRequest(inputsData);
    clearForm(e.target);
  } else {
    validateAllInputs();
  }
}

function onUserInputInput(e) {
  if (toolTipStatus.status) {
    removeClass(toolTipStatus.element, ACTIVE_CLASS);
    clearToolTipStatus();
  }
  const inputType = e.target.name;
  const inputData = getInputData(e.target);

  inputsData[inputType] = inputData;

  if (inputsError[inputType] !== '') {
    const errorMessage = e.target.nextElementSibling;
    validateInputData(inputsData[inputType], inputType);

    if (validateInputData(inputsData[inputType], inputType)) {
      removeClass(e.target, INVALID_CLASS);
      removeClass(errorMessage, ACTIVE_CLASS);
      clearError(errorMessage, inputType);
    } else {
      errorMessage.textContent = inputsError[inputType];
    }
  }
}

function onUserInputBlur(e) {
  if (toolTipStatus.status) {
    removeClass(toolTipStatus.element, ACTIVE_CLASS);
    clearToolTipStatus();
  }
  const inputType = e.target.name;
  const errorMessage = e.target.nextElementSibling;

  if (!validateInputData(inputsData[inputType], inputType)) {
    addClass(e.target, INVALID_CLASS);
    addClass(errorMessage, ACTIVE_CLASS);
    errorMessage.textContent = inputsError[inputType];
  }
}

function onUserInputFocus(e) {
  const parentEl = e.target.closest('.' + FORM_ITEM_CLASS);
  const toolTip = parentEl.querySelector('.' + TOOL_TIP_CLASS);
  const inputCoords = e.target.getBoundingClientRect();
  const toolTipTop = inputCoords.bottom + 5;
  const toolTipLeft = inputCoords.left + (e.target.offsetWidth - toolTip.offsetWidth) / 2;

  toolTip.style.top = toolTipTop + 'px';
  toolTip.style.left = toolTipLeft + 'px';

  addClass(toolTip, ACTIVE_CLASS);
  setToolTipStatus(toolTip);
}

function getInputData(el) {
  return el.value;
}
function validateAllInputs() {
  for (const key in inputsData) {
    if (!Object.hasOwn(inputsData, key)) continue;

    validateInputData(inputsData[key], key);
  }
  userInputs.forEach((userInput) => {
    const inputType = userInput.name;
    const errorMessage = userInput.nextElementSibling;

    if (!validateInputData(inputsData[inputType], inputType)) {
      addClass(userInput, INVALID_CLASS);
      addClass(errorMessage, ACTIVE_CLASS);
      errorMessage.textContent = inputsError[inputType];
    }
  });
}

function validateInputData(data, inputType) {
  if (data === '') {
    inputsError[inputType] = 'Field mustn`t be empty!';

    return false;
  }
  if (inputType === 'name') {
    if (!/^[a-zA-Z'`]+$/.test(data)) {
      inputsError.name = 'Name must include only words!';

      return false;
    }
    if (data.length < 3) {
      inputsError.name = 'Name must be more 2 letters!';

      return false;
    }
    return true;
  }

  if (inputType === 'email') {
    if (!/@/.test(data)) {
      inputsError.email = 'It`s must be email';

      return false;
    }
    if (data.length < 4) {
      inputsError.email = 'Email must be more 4 letters!';

      return false;
    }
    return true;
  }
  if (inputType === 'password') {
    if (data.length < 8) {
      inputsError.password = 'Password must include 8 or more characters!';

      return false;
    }
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/.test(data)) {
      inputsError.password =
        'Password must include: more 1 lower letter, more 1 upper letter, more 1 digit, more 1 symbol!';

      return false;
    }

    return true;
  }
}

function addClass(el, className) {
  el.classList.add(className);
}

function removeClass(el, className) {
  el.classList.remove(className);
}

function clearError(viewEl, errorType) {
  viewEl.textContent = '';
  inputsError[errorType] = '';
}
function sendRequest(data) {
  console.log('send data:', data);
}
function isInputsErrorEmpty() {
  for (const key in inputsError) {
    if (!Object.hasOwn(inputsError, key)) continue;

    if (inputsError[key] !== '') return false;
  }
  return true;
}

function isInputsDataFilled() {
  for (const key in inputsData) {
    if (!Object.hasOwn(inputsData, key)) continue;

    if (inputsData[key] === '') return false;
  }
  return true;
}

function setToolTipStatus(element) {
  toolTipStatus.element = element;
  toolTipStatus.status = true;
}

function clearToolTipStatus() {
  toolTipStatus.element = '';
  toolTipStatus.status = false;
}

function clearForm(form) {
  for (const key in inputsData) {
    if (!Object.hasOwn(inputsData, key)) continue;

    inputsData[key] = '';
    form[key].value = '';
  }
}
