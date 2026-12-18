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

The `meplink` folder is mep for Windows and Linux. Run the **Build meplink** workflow to get `meplink-win.exe` and `meplink-linux.AppImage` under Releases. On PC, Get downloads the IPA in your browser so you can use it with Sideloadly or SideStore.

## Notes

- You need SideStore, AltStore or Sideloadly already set up.
- mep doesn't host or check the apps. Only add sources you trust, and only share apps you're allowed to share.
- If you wrap mep into an IPA, make sure the wrapper allows `sidestore://` and `altstore://` links.
