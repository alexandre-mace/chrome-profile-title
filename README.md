# Profile Title

A Chrome extension that prefixes every page title with the name of the Chrome profile
(`[Work] Inbox`), so you can tell your windows apart in the macOS Dock menu and the Window
menu. Chrome does not do it itself: it adds the profile name only to the title it exposes
to screen readers.

The prefix is put back every time the page changes its title, so it stays on web apps that
rewrite theirs as you use them. The extension sends nothing anywhere and never updates
itself: it runs the code in this folder and nothing else.

## Install, once per profile

1. Open `chrome://extensions` and turn on **Developer mode**, top right.
2. Click **Load unpacked** and pick this folder.
3. Pin the extension's icon, click it and type the profile's name.

Tabs that are already open get the prefix without a reload.

## Update

After changing the code, click the extension's reload icon in `chrome://extensions`, in
each profile.

## Limits

Chrome keeps extensions out of `chrome://` pages, the New Tab page, the Chrome Web Store and
the PDF viewer: a window whose active tab is one of them keeps its usual title.

The popup is in French.

## License

[MIT](LICENSE)
