# Blog posts

Every post is one HTML file in this folder and opens at:

```
https://access-sudo.github.io/elite-wedding-3/Blog/<file-name>.html
```

So `Blog/luxury-wedding-decorations-in-agra.html` opens at
`/elite-wedding-3/Blog/luxury-wedding-decorations-in-agra.html`.

## Adding a post

1. Put the HTML file in this folder. Use the exact slug (lower-case, hyphens,
   no spaces) - `blogs.html` already links 32 of these filenames, so if the
   name matches one of them the card on `blogs.html` starts working by itself.
2. Inside the post, keep the paths the two existing posts use: `../index.html`,
   `../contact.html`, `../blogs.html` for links, and the full
   `https://access-sudo.github.io/elite-wedding-3/style.css` for the stylesheet.
   A post that uses `style.css` or `index.html` without `../` will load broken,
   because it sits one folder deep.
3. Images can stay as full `https://eliteweddingsindia.com/images/blog/...`
   URLs - those load fine. Or commit the file into `assets/` and point at
   `../assets/<name>.jpg`.
4. Give each post a `<title>`, a `<meta name="description">` and a
   `<meta property="og:image">`. The listing reads the card's title, text and
   image straight from those three.

## Posts whose filename is not already linked on blogs.html

Run this from the repo root and commit the result:

```
node tools/build-blog-index.js
```

It rewrites `posts.json` from the files in this folder, and `blogs.html` adds a
card for anything in `posts.json` that is not already in its markup.

`blogs.html` also checks every card on load and hides the ones whose post file
is missing, so a listed-but-not-yet-uploaded post never shows a broken card.
