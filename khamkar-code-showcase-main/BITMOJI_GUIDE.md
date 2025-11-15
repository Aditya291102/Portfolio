# How to Add Your Bitmoji to the Portfolio

## Method 1: Using Bitmoji Chrome Extension (Recommended)

1. **Install Bitmoji Extension**
   - Go to [Bitmoji Chrome Extension](https://chrome.google.com/webstore/detail/bitmoji/bfgdeiadkckfbkeigkoncpdieiiefpig)
   - Install the extension and sign in with your Snapchat account

2. **Get Your Bitmoji Avatar ID**
   - Open the Bitmoji extension
   - Right-click on any Bitmoji sticker and select "Copy Image Address"
   - You'll get a URL like: `https://sdk.bitmoji.com/render/panel/XXXXX-XXXXX-XXXXX...`
   - Copy the ID part (the long string after `/panel/`)

3. **Update Your Portfolio**
   - Open `src/components/Hero.tsx`
   - Find line 27: `src="https://sdk.bitmoji.com/render/panel/YOUR_BITMOJI_ID_HERE"`
   - Replace `YOUR_BITMOJI_ID_HERE` with your actual Bitmoji ID

## Method 2: Using Direct Bitmoji URL

1. Go to [Bitmoji for Games](https://www.bitmoji.com/stickers/)
2. Sign in and find a sticker you like
3. Right-click and "Copy Image Address"
4. Update line 27 in `src/components/Hero.tsx` with this complete URL

## Method 3: Using a Custom Avatar Image

If you prefer to use a different avatar image:

1. Place your image in the `public` folder (e.g., `public/bitmoji.png`)
2. Update line 27 in `src/components/Hero.tsx`:
   ```tsx
   src="/bitmoji.png"
   ```

## Popular Bitmoji Poses for Portfolios

- Waving pose: Great for greeting visitors
- Pointing pose: Good for directing attention
- Laptop/coding pose: Perfect for developer portfolios
- Thumbs up: Friendly and approachable

## Fallback

Don't worry! If the Bitmoji fails to load, the code automatically falls back to your existing `ProfilePic.png`, so your site will always look good.

---

**Note**: Your Bitmoji is personal to your Snapchat account. The URL will only work if it's publicly accessible.
