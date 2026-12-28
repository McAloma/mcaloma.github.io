# Ri Su · McAloma

[Personal homepage](https://mcaloma.github.io/) built with Jekyll.

## Updating the homepage

- Edit the two introductions in `_pages/about.md` and the contact details in `_config.yml`.
- Add news in reverse chronological order to `_data/news.yml`. The homepage displays the first three items. Use a quoted YYYY-MM month and an optional day.
- Each paper has one entry in `_data/papers.yml` (short titles, bilingual overview, links, `tier`, topics, and permanent citation anchor) and a matching `id` in `_data/research.yml` (full citation, author list, group, and extra resources). The file order controls the homepage and bibliography respectively.
- Use `data`, `rec`, and `imaging` for the topic filters. Multiple topics are allowed. An empty list keeps a paper in All only. The same filters apply on the homepage and Publications.
- Add a matching entry to `_data/results.yml` with a link to the source and a bilingual finding for each experiment. The first finding also appears on Publications. Use `points` with explicit axis limits for same-task comparisons, `stats` for independent measurements, or `image` for the retrieval examples. Quote numbers to preserve trailing zeros. The URICA image panels in `images/results/` come from Figure 5 of the [CVPR paper](https://mcaloma.github.io/URICA_page/static/pdfs/URICA_CVPR.pdf#page=8).
- The homepage renders results in `_includes/showcase.html` and `_includes/result-figure.html`. Publications links to `/#paper-<id>` for the animated method and `/#results-<id>` for the reported results. Paper icons live in `images/pixel/icon-<id>.webp`. Gold, violet, blue and green accents follow the paper’s `tier`.
- Register each animation in the corresponding subject file under `assets/js/diagrams/`. Each has three bilingual steps and a drawing function of normalized time `t` from 0 to 1. Keep the final frame legible by itself for readers who prefer reduced motion. The shared player in `player.js` handles playback, step navigation and language changes.
- Edit the navigation in `_data/navigation.yml`. The main sections use `_layouts/folio.html` and the homepage adds `_layouts/home.html`. The styles, language switch, night mode and menu are in `assets/css/folio.css` and `assets/js/folio.js`.

## Local preview

Tested with Ruby 3.3 and Bundler 2.5. From the repository root, run

```sh
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve --config _config.yml,_config.dev.yml --host 127.0.0.1
```

Open [the preview](http://localhost:4000/). Restart the server after editing a configuration file. For a static build, run `bundle exec jekyll build`.

## Template credits

(The template is from academicpages. Check the related information below.)

===========================================================================

A Github Pages template for academic websites. This was forked (then detached) by [Stuart Geiger](https://github.com/staeiou) from the [Minimal Mistakes Jekyll Theme](https://mmistakes.github.io/minimal-mistakes/), which is © 2016 Michael Rose and released under the MIT License. See LICENSE.md.

I think I've got things running smoothly and fixed some major bugs, but feel free to file issues or make pull requests if you want to improve the generic template / theme.

# Instructions

1. Register a GitHub account if you don't have one and confirm your e-mail (required!)
1. Fork [this repository](https://github.com/academicpages/academicpages.github.io) by clicking the "fork" button in the top right. 
1. Go to the repository's settings (rightmost item in the tabs that start with "Code", should be below "Unwatch"). Rename the repository "[your GitHub username].github.io", which will also be your website's URL.
1. Set site-wide configuration and create content & metadata (see below -- also see [this set of diffs](http://archive.is/3TPas) showing what files were changed to set up [an example site](https://getorg-testacct.github.io) for a user with the username "getorg-testacct")
1. Upload any files (like PDFs, .zip files, etc.) to the files/ directory. They will appear at https://[your GitHub username].github.io/files/example.pdf.  
1. Check status by going to the repository settings, in the "GitHub pages" section
1. (Optional) Use the Jupyter notebooks or python scripts in the `markdown_generator` folder to generate markdown files for publications and talks from a TSV file.

See more info at https://academicpages.github.io/

# Changelog -- bugfixes and enhancements

There is one logistical issue with a ready-to-fork template theme like academic pages that makes it a little tricky to get bug fixes and updates to the core theme. If you fork this repository, customize it, then pull again, you'll probably get merge conflicts. If you want to save your various .yml configuration files and markdown files, you can delete the repository and fork it again. Or you can manually patch. 

To support this, all changes to the underlying code appear as a closed issue with the tag 'code change' -- get the list [here](https://github.com/academicpages/academicpages.github.io/issues?q=is%3Aclosed%20is%3Aissue%20label%3A%22code%20change%22%20). Each issue thread includes a comment linking to the single commit or a diff across multiple commits, so those with forked repositories can easily identify what they need to patch.
