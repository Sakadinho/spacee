# Space Explorer — User Guide

Welcome to **Space Explorer**, your window onto NASA's Astronomy Picture of the Day. This guide walks through every screen and feature. It is written to be pasted directly into your GitHub repository **Wiki**.

> **How to add this to your GitHub wiki:** open your repository on GitHub → click the **Wiki** tab → **Create the first page** (or **New Page**) → paste this file's contents → **Save Page**. The headings below become the page's table of contents automatically.

---

## Contents

1. Getting the app running
2. Finding your way around
3. The Today screen
4. The Gallery screen
5. The Detail screen
6. The Saved screen
7. The Settings screen
8. Working offline
9. Using your own NASA API key
10. Frequently asked questions

---

## 1. Getting the app running

You do not need any prior setup beyond Node.js.

1. Clone the repository and move into it.
2. Run `npm install` to restore dependencies.
3. Run `npm start`.
4. Open **http://localhost:4200/** in your browser.

The app opens on the **Today** screen and immediately loads the current Astronomy Picture of the Day.

---

## 2. Finding your way around

A **tab bar** sits at the bottom of the screen with four destinations:

- **Today** — the picture of the day and the past week.
- **Gallery** — browse random images or pick a date.
- **Saved** — the images you have starred.
- **Settings** — API key, connection status, and data controls.

Tap any tab to switch. Your place in each tab is preserved as you move between them.

---

## 3. The Today screen

The Today screen leads with a large hero image (or video) of the current Astronomy Picture of the Day.

- **Title, date, and credit** appear beneath the image. If the author provided a copyright credit, it is shown as a chip.
- **Explanation** gives NASA's write-up. Tap **Full story** to read the complete text on the Detail screen.
- **Save** adds the image to your Saved collection. The button turns gold and reads **Saved** once added; tap again to remove.
- **Share** opens your device's share sheet (on desktop, the link is copied to your clipboard).
- **Recent days** is a swipeable rail of the previous week. Tap any card to open its Detail screen.
- **Pull down** on the screen to refresh, or use the **refresh** button in the top-right.

If today's media is a video, a **Watch today's video** button appears over the thumbnail.

---

## 4. The Gallery screen

The Gallery lets you explore NASA's archive in two ways. Use the segment control at the top to switch modes.

**Random mode**

- Drag the slider to choose **how many images** you want (3 to 12).
- Tap **Shuffle the cosmos** to load a fresh random set.
- Results appear as a responsive grid of cards.

**By date mode**

- Use the calendar to **pick a day** (anything from 16 June 1995 to today).
- Tap **Load this day** to fetch that date's picture.
- Tap the resulting card to open its full detail.

---

## 5. The Detail screen

Opening any card brings you to the Detail screen, which shows everything about a single image.

- **Tap the image** to open a full-screen **HD lightbox**. Tap the close button to return.
- **Save** / **Share** work exactly as on the Today screen.
- **View on NASA** opens the original Astronomy Picture of the Day page in a new tab.
- Use the **Back** button (top-left) to return to where you came from.

If you opened a **saved** image, it appears instantly from your device and then quietly refreshes if you are online.

---

## 6. The Saved screen

Everything you star is collected here as a grid.

- The count at the top reminds you how many images are saved and notes that they are **available offline**.
- Tap any card to reopen its Detail screen.
- Tap the **red trash icon** on a card to remove just that image.
- Tap the **trash icon in the top-right** to clear the entire collection (you will be asked to confirm).

Saved images live on your device, so they survive closing the app and are viewable with no connection.

---

## 7. The Settings screen

Settings is organised into four cards.

- **Connection** — a live badge shows **Online** or **Offline** along with the connection type, read directly from your device.
- **NASA API key** — see, change, or reset the key used for requests (see section 9).
- **Storage** — see how many images you have saved, **clear the image cache**, or **clear saved images**.
- **About** — app information, the technologies used, and a link to NASA's APOD archive.

---

## 8. Working offline

Space Explorer is designed to stay useful without a connection.

- When you go offline, a **banner** appears at the top of the Today and Gallery screens.
- The Today screen falls back to the **last picture you loaded**.
- Your **Saved** images are always available and open instantly.
- When your connection returns, pull to refresh (or revisit a tab) to load fresh content.

---

## 9. Using your own NASA API key

The app is preconfigured with NASA's shared **DEMO_KEY**, which is limited to roughly 30 requests per hour. If images stop loading, you have probably reached that limit.

To use your own free key:

1. Visit **https://api.nasa.gov/** and request a key (it takes under a minute).
2. In the app, go to **Settings → NASA API key**.
3. Paste your key into the field and tap **Save key**.
4. To go back to the shared key at any time, tap **Use DEMO_KEY**.

Your key is stored privately on your device.

---

## 10. Frequently asked questions

**Why did the picture stop loading?**
You have most likely hit the DEMO_KEY rate limit. Add your own key in Settings (section 9) or wait a few minutes.

**A particular date would not load in Gallery.**
Each day's picture is published in the morning US time. If you choose a date before that day's image is posted, pick an earlier date.

**Where are my saved images kept?**
On your own device, using the browser's built-in storage. They are never uploaded anywhere.

**Does sharing work on a computer?**
On phones it opens the native share sheet. On most desktop browsers it copies the link to your clipboard instead.
