const room = document.querySelector('#room');
const dialog = document.querySelector('#viewer');
const project = dialog.querySelector('#project');

const movie = project.querySelector('#movie');
const play = project.querySelector('#play');
const photo = document.querySelector('#photo');
const enlarge = project.querySelector('#enlarge');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let source = null;
let closing = false;

function reveal(button) {
  if (dialog.open) return;
  source = button;
  project.hidden = false;
  dialog.setAttribute('aria-label', projectData['51-car'].title);
  button.classList.add('selected');
  dialog.showModal();
  requestAnimationFrame(() => dialog.classList.add('opened'));
  project.querySelector('.dismiss').focus({ preventScroll: true });
}

async function putBack() {
  if (!dialog.open || closing || photo.open) return;
  closing = true;
  if (!project.hidden) {
    movie.pause();
    if (movie.currentTime > 0) movie.currentTime = 0;
    movie.controls = false;
    play.hidden = false;
  }
  dialog.classList.remove('opened');
  await new Promise(resolve => setTimeout(resolve, reduced.matches ? 80 : 240));
  dialog.close();
  source?.classList.remove('selected');
  source?.focus({ preventScroll: true });
  source = null;
  closing = false;

}


dialog.addEventListener('click', event => {
  if (event.target === dialog || event.target.closest('.dismiss')) putBack();
});
dialog.addEventListener('cancel', event => { event.preventDefault(); putBack(); });
movie.controls = false;
play.addEventListener('click', async () => {
  if (closing) return;
  movie.controls = true;
  play.hidden = true;
  try {
    await movie.play();
    if (!closing && dialog.open && !photo.open) movie.focus({ preventScroll: true });
  } catch {
    if (!closing && dialog.open) play.hidden = false;
  }
});
movie.addEventListener('ended', () => { movie.controls = false; play.hidden = false; });
enlarge.addEventListener('click', () => {
  if (closing) return;
  movie.pause();
  photo.querySelector('img').src = enlarge.querySelector('img').src;
  photo.showModal();
});
photo.addEventListener('click', () => photo.close());

