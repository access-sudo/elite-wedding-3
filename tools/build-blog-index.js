#!/usr/bin/env node
/**
 * Builds Blog/posts.json from the post files that ACTUALLY exist in Blog/.
 *
 * Each card's title, excerpt and image are read from the post file itself
 * (<title>, meta description, og:image, else its first body image), so a post
 * only has to be dropped into Blog/ - nothing is typed twice.
 *
 * Run from the repo root:  node tools/build-blog-index.js
 */
const fs = require('fs');
const path = require('path');

const BLOG_DIR = path.join(__dirname, '..', 'Blog');
const OUT_FILE = path.join(BLOG_DIR, 'posts.json');
const TITLE_SUFFIX = /\s*[|\-]\s*Elite Weddings? India.*$/i;

// The hand-picked order of the original blogs.html listing; anything else is
// appended afterwards, alphabetically.
const PREFERRED_ORDER = [
  'luxury-wedding-event-organisers-in-delhi.html',
  'how-to-create-an-unforgettable-wedding-celebration-in-agra.html',
  'how-to-organize-a-grand-wedding-in-agra.html',
  'luxury-wedding-decorations-in-agra.html',
  'how-to-plan-a-luxury-wedding-in-agra.html',
  'wedding-celebration-services-in-agra.html',
  'complete-wedding-services-in-agra.html',
  'premium-wedding-management-services-in-agra.html',
  'wedding-guest-hospitality-services-in-agra.html',
  'how-to-choose-the-perfect-wedding-venue-in-india.html',
  'best-wedding-themes-for-a-royal-wedding.html',
  'how-to-manage-wedding-guests-at-a-destination-wedding.html',
  'how-to-create-a-royal-wedding-experience-in-delhi.html',
  'customized-wedding-decor-services-in-agra.html',
  'complete-wedding-management-services-in-agra.html',
  'multi-function-wedding-planning-in-delhi.html',
  'best-wedding-event-company-in-delhi.html',
  'best-wedding-planning-company-in-india.html',
  'wedding-management-company-in-delhi.html',
  'complete-wedding-management-services-in-india.html',
  'destination-wedding-planning-services-in-india.html',
  'royal-wedding-decoration-in-agra.html',
  'best-luxury-wedding-venues-in-delhi.html',
  'luxury-destination-wedding-planners-in-india.html',
  'best-luxury-destination-wedding-planner-for-your-dream-wedding-in-india.html',
  'grand-wedding-celebration-management-in-delhi.html',
  'how-to-plan-a-estination-wedding-iin-delhi.html',
  'best-destination-wedding-in-jim-corbett.html',
  'best-destination-wedding-planner-and-event-organizer-in-gra.html',
  'bestweddingplanner.html',
  'best-wedding-planner-and-decorator-in-agra.html',
  'best-wedding-planners-in-delhi-and-india.html'
];

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decode(str) {
  return String(str || '')
    .replace(/&(#?[a-z0-9]+);/gi, function (m, k) {
      var key = k.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(ENTITIES, key)) return ENTITIES[key];
      if (/^#\d+$/.test(key)) return String.fromCharCode(parseInt(key.slice(1), 10));
      return m;
    })
    .replace(/\s+/g, ' ')
    .trim();
}

// Reads <meta> tags without caring whether content= comes before or after name=.
function metaTags(html) {
  return (html.match(/<meta\b[^>]*>/gi) || []).map(function (tag) {
    var attrs = {};
    var re = /([a-zA-Z:_-]+)\s*=\s*("([^"]*)"|'([^']*)')/g;
    var m;
    while ((m = re.exec(tag)) !== null) {
      attrs[m[1].toLowerCase()] = m[3] !== undefined ? m[3] : m[4];
    }
    return attrs;
  });
}

function metaValue(metas, keys) {
  for (var i = 0; i < keys.length; i++) {
    for (var j = 0; j < metas.length; j++) {
      var id = (metas[j].property || metas[j].name || '').toLowerCase();
      if (id === keys[i] && metas[j].content) return decode(metas[j].content);
    }
  }
  return '';
}

function firstBodyImage(html) {
  var imgs = html.match(/<img\b[^>]*>/gi) || [];
  for (var i = 0; i < imgs.length; i++) {
    var src = imgs[i].match(/\bsrc\s*=\s*("([^"]*)"|'([^']*)')/i);
    var url = src ? (src[2] !== undefined ? src[2] : src[3]) : '';
    if (!url || /logo/i.test(url)) continue; // skip the header logo
    return decode(url);
  }
  return '';
}

function firstParagraph(html) {
  var paras = html.match(/<p\b[^>]*>[\s\S]*?<\/p>/gi) || [];
  for (var i = 0; i < paras.length; i++) {
    if (/class\s*=\s*("|')[^"']*meta/i.test(paras[i])) continue;
    var text = decode(paras[i].replace(/<[^>]*>/g, ''));
    if (text.length > 60) {
      return text.length > 220 ? text.slice(0, 217).replace(/\s+$/, '') + '...' : text;
    }
  }
  return '';
}

function readPost(file) {
  var html = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
  var metas = metaTags(html);
  var rawTitle = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '';
  var h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  var title =
    metaValue(metas, ['og:title']) ||
    decode(rawTitle).replace(TITLE_SUFFIX, '').trim() ||
    (h1 ? decode(h1[1].replace(/<[^>]*>/g, '')) : '') ||
    file.replace(/\.html?$/i, '').replace(/[-_]+/g, ' ');
  return {
    file: file,
    title: title,
    excerpt: metaValue(metas, ['description', 'og:description']) || firstParagraph(html),
    image: metaValue(metas, ['og:image', 'twitter:image']) || firstBodyImage(html)
  };
}

var files = fs.readdirSync(BLOG_DIR).filter(function (f) {
  return /\.html?$/i.test(f) && f.charAt(0) !== '_' && f.toLowerCase() !== 'index.html';
});

function rank(f) {
  var i = PREFERRED_ORDER.indexOf(f);
  return i === -1 ? PREFERRED_ORDER.length : i;
}
files.sort(function (a, b) {
  return rank(a) - rank(b) || a.localeCompare(b);
});

var posts = files.map(readPost);
fs.writeFileSync(OUT_FILE, JSON.stringify({ count: posts.length, posts: posts }, null, 2) + '\n');
console.log('Blog index: ' + posts.length + ' post(s) -> Blog/posts.json');

var noImage = posts.filter(function (p) { return !p.image; }).map(function (p) { return p.file; });
if (noImage.length) console.log('No image found for: ' + noImage.join(', '));
