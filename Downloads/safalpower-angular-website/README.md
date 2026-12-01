# SafalPower — Angular static website

A premium, responsive, single-page Angular website for SafalPower cleaning products.

## Included
- Angular 20 standalone application
- Responsive desktop, tablet and mobile layout
- Product collection with category filters
- Brand story, product promise and contact sections
- Click-to-call and WhatsApp enquiry links
- Static front end: no backend or database required

## Run locally
1. Install Node.js 20.19+ or 22.12+.
2. Extract this ZIP and open the project folder in VS Code.
3. Open a terminal in the project folder and run:

   ```bash
   npm install
   npm start
   ```

4. Open `http://localhost:4200`.

## Create production static files
Run:

```bash
npm install
npm run build
```

The production site is generated in `dist/safalpower/browser/`. Upload the contents of that folder to static hosting such as AWS S3 + CloudFront, Netlify or your web host.

## Personalise before publishing
- Update product descriptions, product names and categories in `src/app/app.component.ts`.
- Replace the CSS bottle illustrations with your real product photos when available.
- Confirm the full postal address and any claims about product performance, certifications or ingredients before publishing.
- The WhatsApp contact number and factory address are currently set to the details supplied for SafalPower.

## Brand details currently shown
- Brand: SafalPower
- Tagline: Safe Clean. Happy Home.
- Contact: Ajay Panchal
- Phone / WhatsApp: +91 70463 28876
- Address: Plot No. 37, Selvino 2, Bakrol, Gujarat, India
