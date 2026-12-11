# HAC website redesign prototype

Interactive prototype by Sirrom Studios for the Housing Assistance Council (ruralhome.org) website redesign RFP.

Pages:

- `index.html`: homepage (Concept 01)
- `library.html`: Research & Resource Library (Concept 02)
- `consulting.html`: Consulting Products Hub (Concept 03)
- `studio.html`: HAC Content Studio, a light look at the staff CMS (Concept 04)

It's a static site with no build step. Pages render with Preact through a small runtime in `js/dc-lite.js`. Changes made in the Content Studio are kept in the visitor's browser (localStorage) and show up on the public pages, so a resource published in the Studio appears in the Library.

All photography is AI-generated concept imagery, to be replaced with HAC-approved photos.
