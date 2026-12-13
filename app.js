const { preference: motionPreference, animateContent } = EdunoMotion;
const { enhancePrimaryButtons } = EdunoUI;
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); navigation.classList.remove('open'); }
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('open', open); });
navigation.addEventListener('click', event => { if (event.target.closest('a, button')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); menu.focus(); } });
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });

const dialog = document.querySelector('#detail-dialog');
const dialogContent = document.querySelector('#dialog-content');
function openDialog(html) {
  dialogContent.innerHTML = html;
  enhancePrimaryButtons(dialogContent);
  dialog.showModal();
  if (!motionPreference.matches) dialog.animate([{ opacity: 0, transform: 'translateY(20px) scale(.98)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' });
}
let dialogClosing = false;
async function closeDialog() {
  if (!dialog.open || dialogClosing) return;
  dialogClosing = true;
  if (!motionPreference.matches) {
    dialog.classList.add('closing');
    await dialog.animate([{ opacity: 1, transform: 'translateY(0) scale(1)' }, { opacity: 0, transform: 'translateY(12px) scale(.985)' }], { duration: 280, easing: 'cubic-bezier(.4,0,1,1)' }).finished.catch(() => {});
  }
  dialog.close();
  dialog.classList.remove('closing');
  dialogClosing = false;
}
document.querySelector('.dialog-close').addEventListener('click', closeDialog);
dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog(); });
dialog.addEventListener('click', event => { const r = dialog.getBoundingClientRect(); if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) closeDialog(); });
function enroll() {
  openDialog(`<h2 id="dialog-title">Your next chapter starts here.</h2><p>Explore EdunoPrime from <strong>${currency(totalPrice())} / ${period === 'monthly' ? 'month' : 'year'}</strong>.</p><p class="dialog-note">This homepage is a preview. Account access and payments are not connected yet. Contact our team to ask about enrollment.</p><a class="button" href="mailto:info@eduno.tech?subject=EdunoPrime%20enrollment"><span class="control-label">Ask about EdunoPrime</span> <img src="assets/arrow%20%20button%20ic.svg" alt="" width="28" height="28"></a>`);
}
document.querySelectorAll('[data-enroll]').forEach(button => button.addEventListener('click', enroll));
document.querySelector('#buy-plan').addEventListener('click', enroll);

let period = 'monthly';
let discount = 0;
const currency = value => `Rp${value.toLocaleString('en-US')}`;
const basePrice = () => period === 'monthly' ? 130000 : 1248000;
const totalPrice = () => basePrice() * (1 - discount);
function updatePrice() {
  document.querySelector('#subtotal').textContent = currency(basePrice());
  document.querySelector('#discount-value').textContent = discount ? `−${currency(basePrice() * discount)}` : 'Rp0';
  document.querySelector('#total').textContent = currency(totalPrice());
  document.querySelector('#billing-note').textContent = period === 'monthly' ? 'One month of learning, on your terms.' : '12 months of learning. Save 20% with yearly billing.';
  document.querySelectorAll('[data-period]').forEach(button => { const selected = button.dataset.period === period; button.classList.toggle('selected', selected); button.setAttribute('aria-pressed', String(selected)); });
}
document.querySelectorAll('[data-period]').forEach(button => button.addEventListener('click', () => { if (period === button.dataset.period) return; period = button.dataset.period; updatePrice(); animateContent(document.querySelector('#total')); }));
document.querySelector('#discount-form').addEventListener('submit', event => {
  event.preventDefault();
  const code = document.querySelector('#discount').value.trim().toUpperCase();
  discount = code === 'EDUNO10' ? .1 : 0;
  document.querySelector('#discount-message').textContent = discount ? 'Preview discount applied: 10% off.' : code ? 'Code not recognized. Try EDUNO10 for a preview discount.' : 'Enter a code. Try EDUNO10 for a preview discount.';
  updatePrice();
});

const subjects = {
  'Math & Logic': 'Build a strong foundation in algebra, geometry, and logical reasoning.',
  'Natural Sciences': 'Connect the dots in biology, chemistry, and physics — from everyday discoveries to quantum ideas.',
  'Social Sciences': 'Understand our world through Indonesian history, geography, and economics.',
  'Languages': 'Express yourself with confidence. Explore English grammar, literature, and Indonesian language skills.'
};
document.querySelectorAll('[data-subject]').forEach(control => control.addEventListener('click', () => {
  const selected = control.dataset.subject;
  document.querySelector('#lesson-description').textContent = subjects[selected];
  animateContent(document.querySelector('#lesson-description'));
  document.querySelectorAll('.lesson-chips button').forEach(button => { const active = button.dataset.subject === selected; button.classList.toggle('selected', active); button.setAttribute('aria-pressed', String(active)); });
}));

const articles = {
  tips: [
    { tag: 'Study smarter', title: 'Transform Your Learning Experience', author: 'Jessica', intro: 'A little structure can make a big difference. Build a routine that puts understanding first.', body: 'Start with one clear goal for each study session. After a lesson, close your notes and explain the idea in your own words. If you get stuck, revisit that specific concept, then try a fresh practice question. Short, focused sessions repeated over time are easier to sustain than last-minute cramming.' },
    { tag: 'Stay curious', title: 'Unlock the Joy of Learning', author: 'William', intro: 'Turn unfamiliar ideas into discoveries with a more curious approach to your lessons.', body: 'Ask how a topic connects to something you already know. Look for a real-world example, sketch a diagram, or talk it through with a friend. Break a difficult question into smaller steps and celebrate the moment each step starts to make sense.' },
    { tag: 'Build confidence', title: 'Get Ready for Your Dream Campus', author: 'Eduno team', intro: 'Make exam preparation feel more manageable, one small milestone at a time.', body: 'Begin with a practice test to spot your strengths and the topics that need attention. Make a realistic weekly plan, mixing new lessons with review. Use timed practice as the exam approaches, and leave space for rest. Steady progress builds confidence.' }
  ],
  products: [
    { tag: 'EdunoPrime', title: 'Your Learning, All in One Place', author: 'Product team', intro: 'Bring concept lessons, practice questions, and exam preparation into your routine.', body: 'Explore EdunoPrime in the pricing section. The learning plan combines video lessons, university entrance exam practice, and mock tests to help you prepare with a clear sense of direction.' },
    { tag: 'Learn anywhere', title: 'From Your Desk to Your Phone', author: 'Product team', intro: 'Choose the screen that works for you, and make time for learning wherever you are.', body: 'A laptop gives you room to work through longer study sessions. A phone makes a quick review easier when you are away from your desk. Choose a quiet moment, set a small goal, and keep building on what you know.' },
    { tag: 'Concepts first', title: 'Make Understanding Your Advantage', author: 'Learning team', intro: 'See why connecting ideas helps you tackle unfamiliar questions with confidence.', body: 'When you understand the principles behind a method, you can adapt it to new problems. Pair each explanation with practice, and ask why each step works. This is the thinking behind our focus on concepts over cramming.' }
  ],
  company: [
    { tag: 'Our story', title: 'Learning With Indonesia Since 2008', author: 'Eduno team', intro: 'A shared ambition to make quality education more accessible to students across Indonesia.', body: 'Eduno’s story starts with a belief in student potential. Since 2008, our focus has been on helping learners build understanding and move toward their educational goals.' },
    { tag: 'Our approach', title: 'Built Around Student Potential', author: 'Learning team', intro: 'Every student deserves the chance to understand, explore, and grow.', body: 'We believe learning works best when students have the space to ask questions and learn at their own pace. Clear explanations and thoughtful practice help turn curiosity into lasting understanding.' },
    { tag: 'Get in touch', title: 'Let’s Talk About Learning', author: 'Eduno team', intro: 'Have a question about Eduno or an idea to share? We would love to hear from you.', body: 'Use the contact links at the bottom of this page to reach out. For enrollment questions, email info@eduno.tech and tell us about your learning goals.' }
  ]
};
function renderArticles(category) {
  const grid = document.querySelector('#article-grid');
  EdunoMotion.forget(grid);
  grid.replaceChildren();
  articles[category].forEach(article => {
    const card = EdunoUI.articleCard({
      ...article,
      onRead: () => openDialog(`<h2 id="dialog-title">${article.title}</h2><p>${article.body}</p><a class="button" href="#lessons" data-close-dialog><span class="control-label">Explore lessons</span> <img src="assets/arrow%20%20button%20ic.svg" alt="" width="28" height="28"></a>`)
    });
    grid.append(card);
  });
  EdunoMotion.observe(grid);
}
document.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-category]').forEach(tab => { const selected = tab === button; tab.classList.toggle('selected', selected); tab.setAttribute('aria-pressed', String(selected)); });
  renderArticles(button.dataset.category);
}));
dialogContent.addEventListener('click', event => { if (event.target.closest('[data-close-dialog]')) closeDialog(); });
renderArticles('tips');
enhancePrimaryButtons();
EdunoMotion.init();
