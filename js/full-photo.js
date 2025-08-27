const bigPicture = document.querySelector('.big-picture');
const body = document.body;

const imgEl = bigPicture.querySelector('.big-picture__img img');
const likesEl = bigPicture.querySelector('.likes-count');
const captionEl = bigPicture.querySelector('.social__caption');

const commentsListEl = bigPicture.querySelector('.social__comments');
const shownCountEl = bigPicture.querySelector('.social__comment-shown-count');
const totalCountEl = bigPicture.querySelector('.social__comment-total-count');

const counterBlockEl = bigPicture.querySelector('.social__comment-count');
const loaderBtnEl = bigPicture.querySelector('.comments-loader');
const closeBtnEl = bigPicture.querySelector('.big-picture__cancel');

function makeCommentItem({ avatar, name, message }) {
  const li = document.createElement('li');
  li.className = 'social__comment';
  li.innerHTML = `
    <img class="social__picture" src="${avatar}" alt="${name}" width="35" height="35">
    <p class="social__text">${message}</p>
  `;
  return li;
}

function renderComments(comments = []) {
  commentsListEl.innerHTML = '';
  const frag = document.createDocumentFragment();
  comments.forEach(c => frag.appendChild(makeCommentItem(c)));
  commentsListEl.appendChild(frag);

  shownCountEl.textContent = comments.length;
  totalCountEl.textContent = comments.length;
}

function closeFullPhoto() {
  bigPicture.classList.add('hidden');
  body.classList.remove('modal-open');
  document.removeEventListener('keydown', onEsc);
  closeBtnEl.removeEventListener('click', closeFullPhoto);
}

function onEsc(e) {
  if (e.key === 'Escape') closeFullPhoto();
}

function showFullPhoto(photoData) {
  imgEl.src = photoData.url;
  imgEl.alt = photoData.description;
  captionEl.textContent = photoData.description;
  likesEl.textContent = photoData.likes;

  renderComments(photoData.comments);

  // Скрыть счетчик и кнопку «загрузить ещё» в этой части задания
  counterBlockEl.classList.add('hidden');
  loaderBtnEl.classList.add('hidden');

  // Показ модалки + запрет прокрутки фона
  bigPicture.classList.remove('hidden');
  body.classList.add('modal-open');

  // Обработчики закрытия
  document.addEventListener('keydown', onEsc);
  closeBtnEl.addEventListener('click', closeFullPhoto);
}

export { showFullPhoto };
