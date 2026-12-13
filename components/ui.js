/* Shared DOM components. Load after tokens.css and styles.css, before page code. */
(() => {
  'use strict';
  const assetRoot = new URL('../assets/', document.currentScript.src);
  const asset = name => new URL(name, assetRoot).href;
  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }
  // Atoms: supplied artwork and shared action controls.
  function icon(name, size = 28, alt = '') {
    const image = node('img');
    image.src = asset(name);
    image.alt = alt;
    image.width = size;
    image.height = size;
    return image;
  }
  function destination(element, href, target) {
    if (!href) throw new TypeError('A link needs a meaningful href.');
    element.href = href;
    if (target) element.target = target;
    if (target === '_blank') element.rel = 'noopener noreferrer';
  }
  function enhancePrimaryButtons(root = document) {
    const selector = '.button:not(.button-outline):not(.button-soft)';
    const buttons = [...root.querySelectorAll(selector)];
    if (root.matches?.(selector)) buttons.unshift(root);
    buttons.forEach(button => {
      if (button.querySelector('.button-sweep')) return;
      const sweep = node('span', 'button-sweep');
      sweep.setAttribute('aria-hidden', 'true');
      Array.from(button.childNodes).forEach(child => sweep.append(child.cloneNode(true)));
      button.append(sweep);
    });
  }
  function button({ label, href, variant = 'primary', size = 'default', type = 'button', onClick, target } = {}) {
    if (!label) throw new TypeError('A button needs a visible label.');
    if (!['primary', 'secondary'].includes(variant)) throw new TypeError('Use a primary or secondary button.');
    const classes = ['button'];
    if (variant === 'secondary') classes.push(size === 'small' ? 'button-soft' : 'button-outline');
    const control = node(href ? 'a' : 'button', classes.join(' '));
    if (href) destination(control, href, target);
    else control.type = type;
    if (onClick) control.addEventListener('click', onClick);
    control.append(node('span', 'control-label', label), icon('arrow  button ic.svg'));
    if (variant === 'primary') enhancePrimaryButtons(control);
    return control;
  }
  function textLink({ label, href, target }) {
    const link = node('a', 'text-link');
    destination(link, href, target);
    link.append(node('span', 'control-label', label), icon('arrow  button ic.svg'));
    return link;
  }
  // Molecules: semantic combinations using the same classes as static markup.
  function sectionHeading({ title, description, id }) {
    const wrapper = node('div', 'section-heading');
    const heading = node('h2', '', title);
    if (id) heading.id = id;
    wrapper.append(heading);
    if (description) wrapper.append(node('p', '', description));
    return wrapper;
  }
  function stat({ label, value, icon: name }) {
    const wrapper = node('div');
    wrapper.append(icon(name, 45), node('span', '', label), node('strong', '', value));
    return wrapper;
  }
  function subjectLink({ label, href, icon: name, onClick }) {
    const link = node('a');
    destination(link, href);
    const image = icon(name);
    image.className = 'subject-icon';
    link.append(image, document.createTextNode(label));
    if (onClick) link.addEventListener('click', onClick);
    return link;
  }
  function benefitCard({ title, description, icon: name }) {
    const card = node('article', 'benefit-card reveal');
    const bar = node('div', 'icon-bar');
    bar.append(icon(name, 48));
    card.append(bar, node('h3', '', title), node('p', '', description));
    return card;
  }
  function quoteCard({ quote, name, affiliation }) {
    const card = node('figure', 'quote-card reveal');
    const quotation = icon('quotationmark.svg', 161);
    quotation.height = 103;
    quotation.className = 'quotation';
    quotation.loading = 'lazy';
    const caption = node('figcaption');
    const avatar = node('span', 'avatar', name.slice(0, 1));
    avatar.setAttribute('aria-hidden', 'true');
    const author = node('span');
    author.append(node('strong', '', name), node('small', '', affiliation));
    caption.append(avatar, author);
    card.append(quotation, node('blockquote', '', quote), caption);
    return card;
  }
  function articleCard({ tag, title, author, intro, href, onRead }) {
    if (!href && !onRead) throw new TypeError('An article needs a destination or a read handler.');
    const card = node('article', 'article-card');
    const banner = node('div', 'article-banner');
    banner.append(node('span', '', tag));
    const body = node('div', 'article-body');
    body.append(node('h3', '', title), node('div', 'article-meta', `Eduno journal · ${author}`), node('p', '', intro));
    body.append(button({ label: 'Read now', variant: 'secondary', href, onClick: onRead }));
    card.append(banner, body);
    return card;
  }
  function socialCard({ label, detail, href, icon: name, iconPosition = 'start', target }) {
    const card = node('a', 'social');
    destination(card, href, target);
    const artwork = node('span', 'social-icon');
    artwork.append(icon(name, 32));
    const copy = node('span', '', label);
    copy.append(node('small', '', detail));
    if (iconPosition === 'end') card.append(copy, artwork);
    else card.append(artwork, copy);
    return card;
  }
  window.EdunoUI = Object.freeze({ asset, icon, button, textLink, sectionHeading, stat, subjectLink, benefitCard, quoteCard, articleCard, socialCard, enhancePrimaryButtons });
})();
