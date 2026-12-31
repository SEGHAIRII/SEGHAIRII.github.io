# seghairii.github.io

A small Jekyll site with no theme dependency. GitHub Pages builds it on every push to the default branch.

| To change | Edit |
| --- | --- |
| Name, role, photo, links | `_config.yml` |
| Introduction and interests | `index.html` |
| Experience, education | `_data/experience.yml`, `_data/education.yml` |
| CV | the `cv` link in `_config.yml` |
| Colours | the variables at the top of `assets/css/style.css` |

**Add a note:** copy `_drafts/note-template.md` into `_notes/`, rename it and write in Markdown. The sidebar and notes page update themselves.

**Add a paper:** copy any file in `_publications/` and change its fields. Leave out the ones you don't need.

**Run it locally:** `bundle install`, then `bundle exec jekyll serve`, and open http://localhost:4000.
