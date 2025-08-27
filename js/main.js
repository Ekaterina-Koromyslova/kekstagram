// js/main.js
import { createPhotoDescriptions } from './photo-description.js';
import { renderPictures } from './thumbnail.js';
import { showFullPhoto } from './full-photo.js';

const NUMBER_OF_REQUIRED_OBJECTS = 25;
const photoDescriptions = createPhotoDescriptions(NUMBER_OF_REQUIRED_OBJECTS);

renderPictures(photoDescriptions);

const picturesContainer = document.querySelector('.pictures');
const cards = Array.from(picturesContainer.querySelectorAll('.picture'));
cards.forEach((card, i) => {
  card.dataset.index = i;
});

picturesContainer.addEventListener('click', (evt) => {
  const card = evt.target.closest('.picture');
  if (!card) return;
  evt.preventDefault();

  const idx = Number(card.dataset.index);
  const data = photoDescriptions[idx];
  if (data) {
    showFullPhoto(data);
  }
});

picturesContainer.addEventListener('keydown', (evt) => {
  if (evt.key !== 'Enter') return;
  const card = evt.target.closest('.picture');
  if (!card) return;
  evt.preventDefault();
  const idx = Number(card.dataset.index);
  const data = photoDescriptions[idx];
  if (data) showFullPhoto(data);
});

console.log(photoDescriptions);


