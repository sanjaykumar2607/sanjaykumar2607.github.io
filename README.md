# MainPortfolio · Sanjay Kumar Tummala

[Live portfolio](https://sanjaykumar2607.github.io/) · [Edit portfolio content](https://github.com/sanjaykumar2607/sanjaykumar2607.github.io/edit/main/content.js) · [Deployment status](https://github.com/sanjaykumar2607/sanjaykumar2607.github.io/actions)

## Update the site

Open **Edit portfolio content**, change the text between quotes, and commit to `main`. GitHub Pages publishes the update automatically. Refresh the live page after deployment.

| Update | Field in content.js |
| --- | --- |
| Availability, role, city and introduction | status, role, location, intro |
| Résumé, contact and social links | resume, email, linkedin, github |
| Work cards, skills and project links | work, including metric and unit |
| DHCP walkthrough and evidence | caseStudy |
| Experience or degree | background, newest first |
| Technical skills and training | skills, courses |

For a new dashboard, add a pair such as `["Project title", "/DataScience/Project/"]` to the Data Science links list. Separate entries with commas. For a new job, copy the first background row and replace its four values. Keep the file free of confidential material. Check that evidence links open while signed out.

The page title, search description, social preview and basic fallback live in `index.html`. If your name or target role changes, update that metadata too. Presentation is in `portfolio.css` and rendering is in `portfolio.js`. `motion.js` controls entry effects, scroll counters, panel movement and the DHCP evidence disclosures. Use the pause button beside the illustration to disable motion. The site respects the device’s reduced-motion setting. No dependencies or build step are required. Preview with a local static server, for example `python -m http.server 8000 --bind 127.0.0.1`. Links starting with / point to separately hosted sites on the live domain.

## Related sites

[Networking](https://sanjaykumar2607.github.io/networkportfolio/) · [Data Science](https://sanjaykumar2607.github.io/DataScience/) · [Cybersecurity](https://sanjaykumar2607.github.io/CyberSecurity/)

This repository serves the main page and legacy redirects. Keep the CityPulse, RetailLens, networking and network-portfolio directories, the two previous specialist HTML paths and the original networking hash redirects intact. Changes here do not edit the specialist repositories.

The hero cards are explanatory diagrams. The social preview uses an AI-generated switch illustration. The DHCP walkthrough links to separate lab screenshots. Font licenses are included in [assets/fonts](assets/fonts/).
