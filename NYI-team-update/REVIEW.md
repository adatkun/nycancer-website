# NY Imaging website comparison

The NYI folder is the web root. Serve it over HTTP or HTTPS. For a local review, run `python3 -m http.server 8000` from inside NYI and visit http://localhost:8000/providers/. The shared navigation and footer use JavaScript and root-relative URLs.

## Team

The revised draft had one real profile and 34 placeholder cards. All 32 entries on https://nyimaging.com/people now have local portraits and pages. The team directory groups 22 physicians, five other clinical staff and five administrators. Names and roles follow the live directory. The 31 new profiles use short editorial summaries. Michael Drabkin retains the original longer profile. The separate HTML preview uses short summaries for everyone.

The team-sources.json file gives the original profile and photo URLs alongside each summary. It is a reference snapshot. Changes to it will not automatically update the static HTML. Confirm titles, credential styling, portrait permissions and biographies before publication. No office assignments or appointment availability were inferred for the new profiles.

## Locations and services

All 18 advertised locations are represented. The 9711 3rd Avenue center now has a page. Port Jefferson Building 1 is linked separately from 2A. The directory uses the live directions coordinates, which should be reviewed against each entrance, particularly the two buildings on Route 112. Verify actual hours and exam availability with operations. The live directory does not substantiate all of the hours in the draft. Brooklyn Myrtle, Lake Success, Manhattan, Washington Heights and Building 1 had no structured service list in the retrieved pages. Existing service tags were retained for the first four. Building 1 asks patients to call. Review differences between individual pages and filters, including Staten Island X-ray. PET scan and PET/CT have separate filters.

All ten main service categories had corresponding draft pages. Medical copy, procedural instructions, same-day results claims and local policies still need owner approval. Replace generic stock images on location pages with verified office photography when available.

## Before replacing the live domain

- routes.csv maps the 32 profiles, team directory and 18 location detail routes. Configure redirects in your hosting environment and add the remaining service and article paths. This file does not implement redirects. The old /locations/port-jefferson-station points to Setauket, while the new /locations/port-jefferson-station.html is 5316 Nesconset Highway. Test that routing explicitly.
- Keep the current NY Imaging routes for /news and its archive, /ada-statement/, /covid-policy/, /nassau-county, /infinitt/, /lung-screening/ and /what-to-expect/interventional-radiology active or migrate them before switching. The refreshed site links to them. It does not include the screening backend. The original HIPAA and Healthix downloads were absent. Request approved PDFs before restoring downloads.
- The official appointment link points to Sherpa Health. The live payment redirect ends at https://pay.nyimaging.com/patient/. Test scheduling, payment and CareSpace login with the appropriate owners. No forms were submitted. The draft uses the CareSpace landing page rather than a captured login URL.
- The insurance page reflects 67 entries from https://nyimaging.com/insurance-billing-information/. The former list differed, including some plans absent from the current website. Have billing verify the latest contracts and restrictions before release.
- This is a source package. Review unlinked tools and old drafts such as find.html and schedules before deployment. No site was published.
- Static checks covered team names, titles, local images, profile targets, directory counts, main local links and script syntax. Full visual testing in desktop and mobile browsers is still needed.
