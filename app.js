const $ = (selector) => document.querySelector(selector);
const nav = $('#nav');
const toggle = $('#toggle');

function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
const navigation = Array.from(nav.querySelectorAll('a'));
const sections = navigation.map((link) => document.querySelector(link.hash));
let waitingForFrame = false;
function updateNavigation() {
  const current = sections.filter(section => !section.hidden && section.getBoundingClientRect().top < innerHeight * 0.44).pop() || sections[0];
  navigation.forEach((link, index) => {
    link.classList.toggle('active', sections[index] === current);
    if (sections[index] === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  waitingForFrame = false;
}
addEventListener('scroll', () => {
  if (!waitingForFrame) {
    waitingForFrame = true;
    requestAnimationFrame(updateNavigation);
  }
}, {passive:true});
updateNavigation();
document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});
const booking = $('#booking');
const reason = $('#reason');
function updateWhatsApp() {
  const message = 'Hello, I would like to request a Little Smiles appointment with Dr. Pranjali Kate for my child. Reason: ' + reason.value + '. Please let me know the available times.';
  $('#whatsapp').href = 'https://wa.me/918055251205?text=' + encodeURIComponent(message);
}
reason.addEventListener('change', updateWhatsApp);
function book(index = 0) {
  setMenu(false);
  reason.selectedIndex = index;
  updateWhatsApp();
  booking.showModal();
}
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => book()));
const care = {
  first: {image:'fox',title:'First check-ups',text:'Tell Dr. Kate what brought you in and give your child time to get familiar with the chair and the little dental mirror. Bring along any previous dental records.',reason:0},
  habits: {image:'bunny',title:'Brushing habits',text:'Bring your child’s toothbrush and describe your usual routine. Ask Dr. Kate to show you and your child how to reach the tricky spots.',reason:1},
  growth: {image:'lion',title:'Growing teeth',text:'A wobbly tooth, a new tooth peeking through, or soreness can raise questions. Tell Dr. Kate what you first noticed and when it started.',reason:2}
};
let careReason = 0;
document.querySelectorAll('[data-care]').forEach(button => {
  button.addEventListener('click', () => {
    const topic = care[button.dataset.care];
    $('#care-title').textContent = topic.title;
    $('#care-text').textContent = topic.text;
    $('#care-img').src = 'assets/' + topic.image + '.webp';
    careReason = topic.reason;
    $('#care-dialog').showModal();
  });
});
$('#care-book').addEventListener('click', () => {
  $('#care-dialog').close();
  book(careReason);
});
const animals = [
  {name:'Fox',image:'fox',clue:'I have pointy ears and a little round mirror. Who am I?'},
  {name:'Bunny',image:'bunny',clue:'My ears are long and I’m hugging a big toothbrush. Can you find me?'},
  {name:'Lion',image:'lion',clue:'I have a golden mane and a shiny white tooth in my paw. Who am I?'}
];
const game = $('#game');
const round = $('#round');
const next = $('#next');
const feedback = $('#feedback');
let clue = 0;
function renderRound() {
  const animal = animals[clue];
  round.replaceChildren();
  feedback.textContent = '';
  next.hidden = true;
  const count = document.createElement('span');
  count.className = 'game-meta';
  count.textContent = 'Clue ' + (clue + 1) + ' of ' + animals.length;
  const question = document.createElement('p');
  question.textContent = animal.clue;
  const choices = document.createElement('div');
  choices.className = 'choices';
  round.append(count, question, choices);
  for (const option of animals) {
    const button = document.createElement('button');
    const img = document.createElement('img');
    img.src = 'assets/' + option.image + '.webp';
    img.alt = '';
    button.append(img, option.name);
    choices.append(button);
    button.addEventListener('click', () => {
      if (animal !== option) {
        feedback.textContent = 'Take another look at the clue and try again!';
        return;
      }
      choices.querySelectorAll('button').forEach(choice => choice.disabled = true);
      const finalClue = clue === animals.length - 1;
      feedback.textContent = finalClue ? 'You found all three friends. Well spotted, smile detective!' : 'You found the ' + animal.name.toLowerCase() + '!';
      next.textContent = finalClue ? 'Play again' : 'Next clue';
      next.hidden = false;
      next.focus();
    });
  }
}
$('#play').addEventListener('click', () => { clue = 0; renderRound(); game.showModal(); });
next.addEventListener('click', () => {
  clue = (clue + 1) % animals.length;
  renderRound();
  round.querySelector('button').focus();
});
