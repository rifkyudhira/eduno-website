const ui = EdunoUI;
const colors = [
  ['Paper', '--paper', '#f6f6f6'], ['Ink', '--ink', '#181818'],
  ['Purple', '--purple', '#291747'], ['Violet', '--violet', '#6824d7'],
  ['Teal', '--teal', '#19d4b5'], ['Orange', '--orange', '#e39116']
];
colors.forEach(([name, token, hex]) => {
  const swatch = document.createElement('div');
  swatch.className = 'guide-swatch';
  const color = document.createElement('div');
  color.className = 'guide-swatch-color';
  color.style.setProperty('--swatch-color', `var(${token})`);
  const caption = document.createElement('p');
  caption.textContent = name;
  const value = document.createElement('small');
  value.textContent = `${token} · ${hex}`;
  caption.append(value);
  swatch.append(color, caption);
  document.querySelector('#swatches').append(swatch);
});
['light-actions', 'dark-actions'].forEach(id => {
  document.getElementById(id).append(
    ui.button({ label: 'Find your learning plan', href: 'index.html#pricing' }),
    ui.button({ label: 'Explore Eduno', variant: 'secondary', href: 'index.html#lessons' }),
    ui.button({ label: 'Read more', variant: 'secondary', size: 'small', href: 'index.html#blogs' }),
    ui.textLink({ label: 'View homepage', href: 'index.html' })
  );
});
[
  { label: 'Established since', value: '2008', icon: 'established since.svg' },
  { label: 'Total students', value: '5M+', icon: 'total students.svg' },
  { label: 'Success stories', value: '>70%', icon: 'success story.svg' }
].forEach(props => document.querySelector('#stat-examples').append(ui.stat(props)));
[
  ['Math & Logic', 'Math & Logics.svg'], ['Natural Sciences', 'Natural Sciences.svg'],
  ['Social Sciences', 'Social Sciences.svg'], ['Languages', 'Languages.svg']
].forEach(([label, icon]) => document.querySelector('#subject-examples').append(ui.subjectLink({ label, icon, href: 'index.html#lessons' })));
function heading(section, props) {
  document.querySelector(section).prepend(ui.sectionHeading(props));
}
heading('#guide-benefits', { title: 'Molecules: learn with confidence', description: 'The same cards, icons, and spacing used on the homepage.', id: 'guide-benefits-title' });
[
  ['Don’t Just Memorize', 'Understand the concepts behind every formula.', 'Don’t Just Memorize.svg'],
  ['Learn at Your Own Pace', 'Pause, revisit, and make the material your own.', 'Learn at Your Own Pace.svg'],
  ['Fun, Engaging Learning', 'Turn tricky subjects into moments of discovery.', 'Fun, Engaging Learning.svg']
].forEach(([title, description, icon]) => document.querySelector('#benefit-examples').append(ui.benefitCard({ title, description, icon })));
heading('#guide-quotes', { title: 'A voice for student stories', id: 'guide-quotes-title' });
document.querySelector('#quote-examples').append(ui.quoteCard({ quote: 'Clear explanations make the next step feel possible.', name: 'Student', affiliation: 'Example component content' }));
heading('#guide-articles', { title: 'Editorial patterns', id: 'guide-articles-title' });
document.querySelector('#article-examples').append(ui.articleCard({ tag: 'Study smarter', title: 'Build a better learning routine', author: 'Eduno team', intro: 'A flexible editorial card with a real destination.', href: 'index.html#blogs' }));
[
  { label: 'Instagram', detail: '@eduno.tech', href: 'https://www.instagram.com/eduno.tech/', icon: 'ri_instagram-fill.svg' },
  { label: 'Email', detail: 'info@eduno.tech', href: 'mailto:info@eduno.tech', icon: 'material-symbols_mail-rounded.svg', iconPosition: 'end' }
].forEach(props => document.querySelector('#social-examples').append(ui.socialCard(props)));
ui.enhancePrimaryButtons();
EdunoMotion.init();
