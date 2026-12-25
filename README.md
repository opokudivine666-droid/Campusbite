# CampusBite

A web app that lets students view a campus food menu and send an order to a vendor on WhatsApp, so they can skip the queue.

**Live site:** (https://opokudivine666-droid.github.io/Campusbite/)

## Features
- Menu with pictures, search and category filter
- Cart with quantities and total, saved in the browser
- Order form with validation
- Order message opens in WhatsApp
- Responsive layout

## Built with
HTML, CSS and plain JavaScript. No frameworks.

## Run it
Download the project and open `index.html` in a browser.

## Files
- `index.html`, `menu.html`, `cart.html`, `help.html`: the pages
- `style.css`: design
- `script.js`: menu, cart and order logic
- `images/`: food photos and drawings
- `TESTING.md`: test record

## Changing the menu
Edit the `MENU` list and `VENDOR_PHONE` in `script.js`. The home page prices are typed in `index.html`, so update them too.

## Security
Typed text is never run as code, form input is checked and a Content Security Policy is set.

## Limitations
- No online payment
- The vendor must confirm each order and price on WhatsApp
- The cart does not sync between devices
- One vendor only

## Credits
- Photos: (downloaded from pinterest and other source)
- AI help: Claude helped write the code (adjust to match your course rules)
