# Recyspot

Milieustraten (NL) + recyclageparken (Flanders), built with Astro from one JSON file.

- Data: src/data/locations.json (official sources only, source_url + checked_at on every record)
- Validate: npm run check-data (also lists open verification items)
- Build: npm run build -> static site in dist/, deploy to Vercel as-is
- Domain, site name and partner links: src/config.mjs
- Cities with an open verify item get noindex until it is resolved
- The lead block stays hidden until a partner URL is filled in
