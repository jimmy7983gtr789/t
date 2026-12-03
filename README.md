# One-Page Website (GitHub Pages Ready)

## Folder Structure
```text
github-pages-site/
├── index.html              # Main webpage (edit text, WhatsApp number, and Email here)
├── style.css               # Design, colors, and mobile responsive rules
├── README.md               # Setup instructions
└── assets/
    ├── hero-cover.jpg      # Top hero background image
    ├── video-cover.jpg     # Video thumbnail / cover image before play
    ├── offer-video.mp4     # Embedded video below the hero section
    └── feature-image.jpg   # Secondary image above the bottom text section
```

## How to Swap Out the Samples
1. **Hero Cover Image:** Drop your image into `assets/` and name it `hero-cover.jpg` (overwriting the sample).
2. **Video Cover / Thumbnail Image:** Drop your video thumbnail image into `assets/` and name it `video-cover.jpg`.
3. **Offer Video:**
   - **Local Video:** Drop your `.mp4` file (H.264 video + AAC audio) into `assets/` and name it `offer-video.mp4` (keep file size under 25 MB for fast loading on GitHub Pages). The download option in the 3-dots menu and right-click save menu are disabled by default.
   - **YouTube / Vimeo Video:** Open `index.html`, delete the `<video>...</video>` block, and uncomment the `<iframe>...</iframe>` block right below it with your YouTube embed link.
4. **Bottom Image:** Drop your image into `assets/` and name it `feature-image.jpg`.
5. **Text, WhatsApp & Email:** Open `index.html` in any text editor and update:
   - Headline & descriptions
   - `2348000000000` in the WhatsApp link (use country code + number without `+` or spaces)
   - `you@example.com` in the Email link

## How to Host on GitHub Pages
1. Create a new public repository on [GitHub](https://github.com).
2. Upload the **contents** of this folder (`index.html`, `style.css`, and the `assets/` folder) directly to the root of your repository.
3. Go to your repository **Settings** → **Pages**.
4. Under **Build and deployment** → **Branch**, select `main` (and `/ (root)`), then click **Save**.
5. Wait 1–2 minutes and your site will be live at `https://<your-username>.github.io/<repo-name>/`.
