// js/full-photo.js

const bigPictureModal = document.querySelector('.big-picture');
const documentBody = document.body;

const fullPhotoImage = bigPictureModal.querySelector('.big-picture__img img');
const likesCountText = bigPictureModal.querySelector('.likes-count');
const photoDescriptionText = bigPictureModal.querySelector('.social__caption');

const commentsListElement = bigPictureModal.querySelector('.social__comments');
const commentsShownCountElement = bigPictureModal.querySelector('.social__comment-shown-count');
const commentsTotalCountElement = bigPictureModal.querySelector('.social__comment-total-count');

const commentCounterBlockElement = bigPictureModal.querySelector('.social__comment-count'); // "N из M комментариев"
const loadMoreCommentsButton = bigPictureModal.querySelector('.comments-loader');           // Кнопка «Загрузить ещё»
const closeModalButton = bigPictureModal.querySelector('.big-picture__cancel');

const COMMENTS_BATCH_SIZE = 5;
let currentPhotoComments = [];
let renderedCommentsCount = 0;

function createCommentListItem({ avatar, name, message }) {
  const listItem = document.createElement('li');
  listItem.className = 'social__comment';
  listItem.innerHTML = `
    <img class="social__picture" src="${avatar}" alt="${name}" width="35" height="35">
    <p class="social__text">${message}</p>
  `;
  return listItem;
}

function updateCommentsCounter() {
  commentsShownCountElement.textContent = renderedCommentsCount;
  commentsTotalCountElement.textContent = currentPhotoComments.length;
}

function renderNextCommentsBatch() {
  if (renderedCommentsCount >= currentPhotoComments.length) return;

  const startIndex = renderedCommentsCount;
  const endIndex = Math.min(renderedCommentsCount + COMMENTS_BATCH_SIZE, currentPhotoComments.length);

  const fragment = document.createDocumentFragment();
  for (let i = startIndex; i < endIndex; i++) {
    fragment.appendChild(createCommentListItem(currentPhotoComments[i]));
  }
  commentsListElement.appendChild(fragment);

  renderedCommentsCount = endIndex;
  updateCommentsCounter();

  if (renderedCommentsCount >= currentPhotoComments.length) {
    loadMoreCommentsButton.classList.add('hidden');
  }
}

function resetCommentsAndRenderFirstBatch(comments) {
  currentPhotoComments = Array.isArray(comments) ? comments : [];
  renderedCommentsCount = 0;
  commentsListElement.innerHTML = '';

  commentCounterBlockElement.classList.remove('hidden');
  loadMoreCommentsButton.classList.remove('hidden');

  if (currentPhotoComments.length === 0) {
    updateCommentsCounter();
    loadMoreCommentsButton.classList.add('hidden');
    return;
  }

  updateCommentsCounter();
  renderNextCommentsBatch();
}

function closeFullPhoto() {
  bigPictureModal.classList.add('hidden');
  documentBody.classList.remove('modal-open');

  document.removeEventListener('keydown', handleDocumentEscKeyDown);
  closeModalButton.removeEventListener('click', closeFullPhoto);
  loadMoreCommentsButton.removeEventListener('click', handleLoadMoreCommentsClick);
}

function handleDocumentEscKeyDown(event) {
  if (event.key === 'Escape') {
    closeFullPhoto();
  }
}

function handleLoadMoreCommentsClick() {
  renderNextCommentsBatch();
}

// публичная функция
function showFullPhoto(photoData) {
  fullPhotoImage.src = photoData.url;
  fullPhotoImage.alt = photoData.description;
  photoDescriptionText.textContent = photoData.description;
  likesCountText.textContent = photoData.likes;

  resetCommentsAndRenderFirstBatch(photoData.comments);

  bigPictureModal.classList.remove('hidden');
  documentBody.classList.add('modal-open');

  document.addEventListener('keydown', handleDocumentEscKeyDown);
  closeModalButton.addEventListener('click', closeFullPhoto);
  loadMoreCommentsButton.addEventListener('click', handleLoadMoreCommentsClick);
}

export { showFullPhoto };

