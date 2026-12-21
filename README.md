# Anindita Ganguly

This is a static website. Run `python3 -m http.server 4180 --bind 127.0.0.1` from this folder and open [the homepage](http://127.0.0.1:4180/). Serving the files over HTTP allows the browser to load the shared SVG icons. The site has no build step.

[The live website](https://abhisekganguly.github.io/aninditaganguly.com/) is published by GitHub Pages from the root of `main`. Pushing an update to that branch triggers a new deployment. If the public URL changes, update the absolute URLs in both HTML files.

## Adding a CV

1. Save the PDF as `assets/cv.pdf`.
2. Change the first setting in `site.js` to `const cvFile = "assets/cv.pdf";`.
3. Test both **View CV** links. Set the value back to `""` to restore the email request links.

## Maintaining the site

- Update the biography, appointments, and education in `index.html`. Keep the structured profile in its head in sync with changes to the current role.
- To change the public contact address, replace all instances of the current address in `index.html`, including the two CV request links.
- Add new records to the beginning of `publications.js`. Use the existing fields and one of the types `Journal`, `Chapter`, `Abstract`, `Thesis`, or `Preprint`. Use a DOI without its URL prefix or a direct `url` for works without a DOI. This is a curated list, with no automatic Scholar sync.
- Edit the three research descriptions and DOI lists in `site.js`. The first DOI in each group appears on the homepage. Each DOI must also be in `publications.js`.
- Replace `assets/anindita-ganguly.png` with a portrait of the same name to update the photo. The circular crop uses the top of the image.

## Sources

The academic history draws on [ORCID](https://orcid.org/0000-0002-2880-2510), an [earlier CV](https://www.scribd.com/document/657997949/AninditaG-CV), and the [Ohio State thesis record](https://rave.ohiolink.edu/etdc/view?acc_num=osu1776784238557822). The owner supplied the [ResearchGate portrait](https://i1.rgstatic.net/ii/profile.image/11431281238086069-1713855669886_Q512/Anindita-Ganguly.jpg). The contact address appears in [ACS Nanoscience Au](https://pmc.ncbi.nlm.nih.gov/articles/PMC12921594/). Confirm the preferred public email, photo reuse permission, and first-person bio with Anindita before launch.

The publication archive combines [Google Scholar](https://scholar.google.com/citations?user=c_9bpWEAAAAJ), ORCID, Crossref, OpenAlex and OhioLINK. Each record links to its DOI or institutional entry. Check affiliations and coauthors when updating the list because several researchers share this name. Journal dates generally reflect the issue year, which can differ from online release dates.
