# CommsCenter

A Windows dispatch panel for FiveM roleplay communities that use the SonoranRadio TeamSpeak 3 plugin. CommsCenter combines radio channel and unit information with TeamSpeak call handling in one window, so a dispatcher can see who is on which frequency, spot incoming 911/311 calls, and move people between channels without leaving the panel.

CommsCenter is a community fork of [Dispatch Panel](https://github.com/jamesg31/Dispatch-Panel) by jamesg31. It is not affiliated with Sonoran Radio or Sonoran Software Systems, LLC.

This project is licensed under the terms of the GNU General Public License Version 3 (GPL-3.0). For the full license see [COPYING](COPYING).

## Features

- **Radio channels and units:** live channel list, unit frequencies, scanning, signal strength, and an Event Log that shows who transmitted, where, and on which channel (with nearest location and postal).
- **Call alerts:** the 911, 311 and Priority 911 buttons turn red and play a tone when someone is waiting. Tones, volume and custom sounds are set in the Sounds menu.
- **Dispatcher awareness:** an amber badge on each call button shows how many dispatchers are already in that channel, and hovering shows their names.
- **Call Center panel:** see everyone waiting in a call channel, send a Call Trace, request a callback, and release callers.
- **10-1 (OOC) channels:** a 10-1 button to join Alpha, Bravo or Staff 10-1, plus right-click moves for units from RTO into a 10-1 channel and back. Channels already in use are marked.
- **Customisable workspace:** drag, resize and hide panels, and reset the layout from the File menu.
- **Timers, private-message popups, backup and restore** of your configuration, and automatic updates.

## Installation

1. Go to the [latest release](https://github.com/spartainman64/dispatch-panel-pro/releases/latest).
2. Download **`CommsCenter-x.y.z.Setup.exe`** and run it.

CommsCenter updates itself automatically when a new release is published.

Windows may show a SmartScreen warning because the installer is not code-signed. Choose **More info**, then **Run anyway**.

## First-time setup

CommsCenter needs TeamSpeak 3 open with the SonoranRadio plugin loaded. On first launch a **Setup Guide** opens and walks you through connecting to TeamSpeak:

1. In TeamSpeak, enable the **ClientQuery** plugin.
2. Copy your ClientQuery **API key**.
3. Paste it into the guide and press **Save & Test**.

You can reopen the guide at any time from **Help → Setup Guide…**. TeamSpeak channel IDs for your community's patrol servers are set under **Configuration → TeamSpeak Settings**.

> **Do not change the Websocket URL** (Configuration → Websocket Settings) unless you know exactly why. It is the address of the SonoranRadio plugin on your own computer, and the default is almost always correct. Your API key does not go there.

## Configuration and data

Settings and data are stored per user in `%APPDATA%\CommsCenter` (open it from the Run box). This folder contains your settings, radio channels, locations and postals.

- Use **File → Backup Configuration** and **Restore Configuration** to move your setup to another computer.
- Channels, locations and postals ship with defaults for the community this build is made for. Locations and postals are matched to the nearest point to a unit's in-game position.
- If the window ever goes blank or a recovery screen appears, use **Repair settings** on that screen.

## Building from source

Requires Node.js.

```
npm install
npm start          # run in development
npm run make       # build the installer locally
npm run publish    # build and upload a draft release to GitHub
```

`npm run publish` needs a `GITHUB_TOKEN` environment variable with access to the repository, and creates a **draft** release that must be published on GitHub before installed copies will update. Bump `version` in `package.json` for every release.

## Credits

Based on [Dispatch Panel](https://github.com/jamesg31/Dispatch-Panel) by jamesg31, used under the GPL-3.0. Postal data is community-provided.
