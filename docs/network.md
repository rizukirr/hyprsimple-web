---
id: network
title: "Network"
sidebar_position: 8
---

`wifi` on its own rescans and lists the networks in range. `wifi "MY NETWORK"` connects to one. An open network, or one you have joined before, connects straight away, and a secured one asks for the password.

From a keybind or a script there is nobody to ask, so pass it instead:

```bash
wifi "MY NETWORK" "my password"
```

`wifi --help` lists both forms. It uses NetworkManager if it is running, and iwd otherwise.

## WiFi country

Each country allows different WiFi channels and power. Without a country set, Linux keeps to what is allowed everywhere. hyprsimple installs `wireless-regdb` and sets the country that matches your timezone, once, during the install or an update. It applies from the next boot.

A country you set yourself is left alone, and so is CachyOS, which sets its own. A timezone that names no country, such as UTC, sets nothing. If you move or change the timezone later, the country stays as it was.

To see or change it, edit `/etc/conf.d/wireless-regdom` and leave one country uncommented. After a reboot, `iw reg get` shows the country in use.
