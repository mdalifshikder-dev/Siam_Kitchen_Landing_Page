# Siam Kitchen — Landing Page

A responsive single-page food landing page built with plain HTML, CSS and JavaScript. No framework, build step or paid hosting is required.

## Files
- `index.html` — page structure, menu content, images and contact details.
- `style.css` — responsive layout, colours, card design, hover effects and mobile styles.
- `script.js` — mobile menu, menu filters, WhatsApp order form and footer year.

## Run locally
Open `index.html` in a browser. For best development experience, use VS Code Live Server.

## Publish on GitHub Pages
1. Extract this ZIP.
2. Upload `index.html`, `style.css`, `script.js` and this README to the root of your GitHub repository.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site.

## Easy edits
### Add your own food photos (each card separately)
1. Create a folder named `images` beside `index.html`.
2. Put your food photos in that folder. Example: `polao.jpg`, `tehari.jpg`, `beef.jpg`.
3. Open `index.html` and find the food card you want to edit (search the food name).
4. Inside that card, find the `photo-placeholder` block. Remove that whole block and paste this:

```html
<div class="food-photo">
  <img src="images/polao.jpg" alt="পোলাও" loading="lazy">
</div>
```

5. Change the file name and `alt` text for each card. For example, use `images/tehari.jpg` for Tehari.

**Important:** The photo frame is responsive and uses `aspect-ratio` with `object-fit: cover`. Portrait, square or landscape images will fit without stretching the card or breaking the layout. Cards without a photo will show a neat placeholder.

### Change Facebook page link
In `index.html`, search for `facebook-placeholder` and replace `href="#"` with the real Facebook Page URL.

### Change WhatsApp number
Search `8801833516104` in `index.html` and `script.js`. Use the country code without `+`, spaces or dashes.

### Change email
Search `ksiam.2248a@gmail.com` in `index.html`.

### Change menu name or description
Find the matching `<article class="food-card">` in `index.html` and edit its heading and paragraph.

## Order notification limitation
The order form opens WhatsApp with the customer's name, phone number, selected food and details pre-filled. The customer must press **Send** in WhatsApp. The owner receives the message as a normal WhatsApp message and can reply to confirm.

Because this is a static GitHub Pages website, it cannot independently send an automatic push notification, save orders to a database, or confirm orders in the background. Those features need a backend or a service integration.

## Image note
The demo food photos are remote Unsplash image URLs and need an internet connection. Replace them with the business's own real food photos before public promotion for the most accurate presentation.


## খাবারের ছবি যোগ করবেন যেভাবে

1. `images` ফোল্ডারে খাবারের ছবি রাখুন।
2. `index.html` ফাইলে Menu section-এর সংশ্লিষ্ট `.food-photo` অংশ খুঁজুন।
3. ওই অংশের ভেতরের HTML comment থেকে `<img ...>` লাইনটি comment-এর বাইরে আনুন।
4. ছবির নাম অনুযায়ী `src` ঠিক রাখুন। যেমন: `images/polao.jpg`।
5. GitHub-এ `index.html` এবং `images` ফোল্ডারসহ commit/push করুন।

প্রতিটি খাবারের ছবির জন্য আলাদা খালি photo slot রাখা আছে। ছবি না যোগ করা পর্যন্ত কোনো placeholder লেখা বা আইকন দেখা যাবে না।
# Siam_Kitchen_Landing_Page
