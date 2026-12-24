# mep

A small app store for iPhone sideloading. mep reads source files from any `https` link and sends the IPA to your sideloader. It's a single HTML file that can be wrapped into an IPA.

## Features

- Add your own sources or direct IPA links
- Search apps by name or developer
- Install with SideStore or AltStore, or download the IPA for Sideloadly
- Recent tab with the last 20 apps you tapped Get on
- Liquid Glass style tab bar, animated loading screen, light and dark mode

## Setup

1. Upload `index.html`, `apps.json` and `icon.png` to your repo.
2. Turn on GitHub Pages in Settings > Pages.
3. Open the Pages link in Safari.

## Adding apps

Edit `apps.json`:

```json
{
  "name": "My source",
  "apps": [
    {
      "name": "App name",
      "developerName": "Developer",
      "iconURL": "https://raw.githubusercontent.com/USER/REPO/main/icon.png",
      "versions": [
        {
          "version": "1.0",
          "downloadURL": "https://github.com/USER/REPO/releases/download/v1.0/app.ipa"
        }
      ]
    }
  ]
}
```

Put the newest version first. Icons and downloads must be `https` links.

## Share your own apps

You don't need to fork mep.

1. Download `apps.json` and upload it to your own public repo.
2. Replace the example with your app's details and IPA link.
3. Share the link to your `apps.json`. People paste it into the source box in mep and tap Add.

## New in this version

- Tap an app for its page: screenshots, description, older versions and Share
- SideStore's community source is built in
- Apps you tapped Get on show an Update button when the source lists a newer version (mep can't see what's actually installed)

## meplink (PC)

The `meplink` folder is mep for Windows and Linux. Run the **Build meplink** workflow to get `meplink-win.exe` and `meplink-linux.AppImage` under Releases. On PC, Get saves the IPA to `Downloads/mep`. The PC tab lists your downloads (Open IPA, Folder) and has a source editor that saves `apps.json`. An app page has **Send to phone**, which shows a QR code for the SideStore install link.

## Sign in with GitHub

Syncs your sources, recents and update tracking between devices through a private gist. It works in the iPhone app and meplink, not in a browser.

1. On GitHub: Settings > Developer settings > OAuth Apps > New OAuth App. Any name, and use your repo link for both URLs.
2. Open the app you made and tick **Enable Device Flow**.
3. Copy its **Client ID** (not a secret) and put it in `index.html` in place of `PASTE_CLIENT_ID_HERE`.
4. Rebuild. In the Sources tab, tap **Sign in**, enter the code on GitHub, and you're in.

mep asks for the `gist` permission, which is GitHub's only option for gists. It covers all your gists, so only sign in on devices you trust. Removing a source on one device may bring it back after the other device syncs.

## More features

- **Library tab:** Saved (hearts) and Recent. Hearts sync with GitHub sign-in.
- **Apps tab chips:** All, A-Z, Newest, Size, Updates.
- **Instant loading:** the last app list is cached, so mep opens with apps even offline.
- **Share a source:** the Share button on a source opens `add.html`, whose button opens mep and adds it (`mepapp://add?url=...`). Upload `add.html` next to `install.html`.
- **Settings (gear icon):** installer, app icon, accent color, replay tour, clear data. For app icons, upload the `icons` folder (six PNGs, including the 3D one) to your repo before building.
- **Discover:** a Featured row at the top.
- **meplink editor:** a form to add apps to your `apps.json`.

## Also included

- **Update check for mep:** the app compares its build number with your latest release (`v` releases for the IPA, `meplink-` releases for the PC app) and shows a Download banner on the Apps tab. The build number is added by the workflows.
- **Starter packs:** after the first tour, pick Emulators, Games, Media or Tools to find sources. Also in Settings.
- **Check link:** on an app's page. Apps with dead links get a warning on their card.
- **Languages:** English and Greek (Settings > Language). It starts in Greek if your phone is in Greek.
- **Accessibility:** a high-contrast mode (also follows your phone's setting), text that follows the iPhone text size, tab and card labels for screen readers.
- **Landing page:** `landing.html`, available at your Pages address plus `/landing.html`.

## Notes

- You need SideStore, AltStore or Sideloadly already set up.
- mep doesn't host or check the apps. Only add sources you trust, and only share apps you're allowed to share.
- If you wrap mep into an IPA, make sure the wrapper allows `sidestore://` and `altstore://` links.
