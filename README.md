# hello-world-chrome-extension

A minimal unpacked Chrome extension (Manifest V3) for testing
[cepm](https://github.com/be-hase/cepm) auto-update.

The popup shows a build marker defined in `popup.js`. To simulate an
upstream update, bump `BUILD` there and push — changing only `popup.js`
keeps `manifest.json` untouched, so cepm can apply the update with a
reload alone.

## Install

```console
$ cepm install git@github.com:be-hase/hello-world-chrome-extension.git
```
