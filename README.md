# Datta Advocate

The Jekyll site for Datta Advocate, providing trauma-informed special education advocacy to families across Virginia.

## Run locally

```sh
bundle exec jekyll serve
```

Open `http://127.0.0.1:4000` to preview the site. Build the static site with `bundle exec jekyll build`.

## Update site content

- Edit the homepage headline, introduction, and call-to-action in the front matter of `index.html`.
- Edit service descriptions in `_data/services.yml`.
- Edit impact figures and the additional housing-support note in `_data/impact.yml`.
- Edit the navigation labels and page links in `_data/navigation.yml`.
- Edit family quotes in `_data/feedback.yml`.
- Edit the About, Services, Contact, Testimonials, Privacy, and Terms pages in `pages/`.
- Edit the typeface and site colors in `_data/template.yml`. Montserrat and the gold/navy palette drive the shared theme.

Shared page structure is in `_layouts/` and `_includes/`; responsive site styles are in `_includes/css/custom.css`.
