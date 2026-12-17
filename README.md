# ShopEase – E-commerce Progressive Web Application

A responsive, installable e-commerce demo built using HTML, CSS, JavaScript, Web App Manifest, Service Worker and LocalStorage.

## Features
- Responsive product catalogue
- Product search and category filters
- Add to cart, remove items and update quantities
- Cart subtotal calculation
- Demo checkout (no real payment processing)
- Cart persistence using LocalStorage
- Install prompt where supported by the browser
- Service Worker caching for offline app-shell access

## Run locally
A PWA must be served over HTTPS or localhost; opening `index.html` directly with `file://` will not enable Service Workers.

### Option 1: VS Code Live Server
1. Open this folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and select **Open with Live Server**.
4. Visit the localhost address shown by Live Server.

### Option 2: Python
From this folder run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Deploy using GitHub Pages
1. Sign in to GitHub and create a new public repository named `shopease-pwa`.
2. Upload all files and folders from this project. Keep the `icons` folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. Your URL will be:
   `https://YOUR-USERNAME.github.io/shopease-pwa/`
7. Replace `YOUR-USERNAME` with your GitHub username and test the URL.

## Technologies and justification
- **HTML5:** semantic structure and accessible controls.
- **CSS3:** responsive layout using Grid, Flexbox and media queries.
- **JavaScript:** product rendering, search, filters, cart and checkout interactions.
- **Web App Manifest:** declares the app name, icons, theme and standalone display mode so supported browsers can install it.
- **Service Worker:** caches the application shell and serves cached files when offline.
- **LocalStorage:** keeps the cart between visits without requiring a backend for this classroom demo.
- **GitHub Pages:** free static hosting with HTTPS, which is required for service workers outside localhost.

## Limitations
This is a front-end academic demonstration. Product data is stored in JavaScript, and checkout is simulated. It does not include user accounts, a server database, inventory synchronization, order fulfilment or real payment processing. A production store would require a secure backend, database, authentication and a compliant payment provider.

## Suggested assignment test cases
1. Open the app and confirm all product cards appear.
2. Search for “watch” and confirm matching products are shown.
3. Select “Fashion” and confirm only fashion products appear.
4. Add a product to the cart and increase/decrease its quantity.
5. Refresh the page and confirm the cart is retained.
6. Place a demo order and confirm the cart is cleared.
7. Load the app once, switch the browser to offline mode, and reload. The cached app shell should still open.
8. Test the responsive layout using mobile device emulation.
