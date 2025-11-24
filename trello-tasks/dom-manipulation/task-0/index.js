'use strict';

const addingPictureForm = document.querySelector('.gallery-pictures .adding-picture');
const galleryPictures = document.querySelector('.gallery-pictures');
const lightBox = document.querySelector('.gallery-pictures .light-box');
const arrowLeft = document.querySelector('.gallery-pictures .light-box .arrow-box .arrow-left');
const arrowRight = document.querySelector('.gallery-pictures .light-box .arrow-box .arrow-right');
const picturesBox = document.querySelector('.gallery-pictures .pictures-box');

const DELETE_BTN_SELECTOR = '.gallery-pictures .pictures-box .picture-card .deleteBtn';
const PICTURE_CARD_SELECTOR = '.gallery-pictures .pictures-box .picture-card';
const PICTURE_SELECTOR = '.gallery-pictures .pictures-box .picture-card .picture';
const LIGHT_BOX_SELECTOR = '.gallery-pictures .light-box';
const ARROW_LEFT_SELECTOR = '.arrow-box .arrow-left';
const ARROW_RIGHT_SELECTOR = '.arrow-box .arrow-right';
const ARROW_BOX_SELECTOR = '.arrow-box';
const ACTIVE_CLASS = 'active';
const PICTURE_CLASS = 'picture';

let activePicture;

addingPictureForm.addEventListener('submit', onAddingPictureFormSubmit);
galleryPictures.addEventListener('click', onGalleryPicturesClick);
document.addEventListener('keydown', onDocumentKeyDown);

function onAddingPictureFormSubmit(e) {
  e.preventDefault();

  const data = {
    url: e.target.load.value,
    description: e.target.description.value,
  };

  renderPicture(data);
  addingPictureForm.reset();
}

function onGalleryPicturesClick(e) {
  if (e.target.matches(DELETE_BTN_SELECTOR)) {
    const card = e.target.closest(PICTURE_CARD_SELECTOR);

    removeElement(card);
  }
  if (e.target.matches(PICTURE_SELECTOR)) {
    activePicture = e.target;
    appendPictureToLightBox(e.target);

    addClass(lightBox, ACTIVE_CLASS);
  }
  if (e.target.matches(LIGHT_BOX_SELECTOR)) {
    removeClass(lightBox, ACTIVE_CLASS);
    removeElement(e.target.children[1]);
    activePicture = null;
  }
  if (e.target.matches(ARROW_RIGHT_SELECTOR)) {
    changePicture(e.target, 'next-step');
  }
  if (e.target.matches(ARROW_LEFT_SELECTOR)) {
    changePicture(e.target, 'previous-step');
  }
}

function onDocumentKeyDown(e) {
  if (e.code === 'ArrowRight') {
    changePicture(arrowRight, 'next-step');
  }
  if (e.code === 'ArrowLeft') {
    changePicture(arrowLeft, 'previous-step');
  }
}

function appendPictureToLightBox(target) {
  const img = document.createElement('img');

  img.src = target.src;
  img.classList.add(PICTURE_CLASS);
  lightBox.append(img);
}
function removeElement(element) {
  element.remove();
}

function addClass(el, className) {
  el.classList.add(className);
}

function removeClass(el, className) {
  el.classList.remove(className);
}

function changePicture(target, step) {
  if (picturesBox.children.length > 1) {
    const arrowBox = target.closest(ARROW_BOX_SELECTOR);
    const activePictureInLightBox = arrowBox.nextElementSibling;
    const nextPicture = findNextPicture(step);

    removeElement(activePictureInLightBox);
    appendPictureToLightBox(nextPicture);
    activePicture = nextPicture;
  }
}

function findNextPicture(step) {
  const pictureCard = activePicture.closest('.picture-card');

  if (step === 'next-step') {
    const nextPictureCard = pictureCard.nextElementSibling;

    if (nextPictureCard) {
      return nextPictureCard.querySelector('.picture');
    } else {
      return picturesBox.children[0].querySelector('.picture');
    }
  }
  if (step === 'previous-step') {
    const previousPictureCard = pictureCard.previousElementSibling;

    if (previousPictureCard) {
      return previousPictureCard.querySelector('.picture');
    } else {
      return picturesBox.children[picturesBox.children.length - 1].querySelector('.picture');
    }
  }
}

function renderPicture(picture) {
  const html = `
                    <article class="picture-card">
                        <img src="${picture.url}" alt="${picture.description}" class="picture" />
                        <h4 class="description">${picture.description} </h4>
                        <div class="manage-box">
                            <a class="deleteBtn">Delete</a>
                        </div>
                    </article>`;

  picturesBox.insertAdjacentHTML('beforeend', html);
}
