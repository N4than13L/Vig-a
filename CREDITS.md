# Credits

This starter uses the following direct dependencies (all permissive licenses
compatible with commercial use and resale). Confirm versions with
`npm ls --depth=0` in your own copy.

## Runtime

| Package                    | Version (installed) | License | Purpose                                                                                                                   |
| -------------------------- | ------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------- |
| react / react-dom          | ^19.2.4             | MIT     | UI runtime                                                                                                                |
| react-router               | ^7.14.0             | MIT     | Routing                                                                                                                   |
| recharts                   | 2.15.4              | MIT     | Charts (shadcn chart wrapper). Note: 2.x line is deprecated upstream in favor of v3; kept for shadcn chart compatibility. |
| @fontsource-variable/geist | ^5.2.8              | OFL-1.1 | Font package (installed by scaffold; the app currently uses the system font stack — see `src/index.css`).                 |
| lucide-react               | ^1.7.0              | ISC     | Icons                                                                                                                     |
| radix-ui                   | ^1.4.3              | MIT     | Headless UI primitives (via shadcn)                                                                                       |
| class-variance-authority   | ^0.7.1              | MIT     | Variant styling                                                                                                           |
| clsx                       | ^2.1.1              | MIT     | Class merging                                                                                                             |
| tailwind-merge             | ^3.5.0              | MIT     | Tailwind class merging                                                                                                    |
| shadcn                     | ^4.2.0              | MIT     | UI component tooling                                                                                                      |
| tw-animate-css             | ^1.4.0              | MIT     | Animation utilities                                                                                                       |

## Development

| Package                                       | Version (installed) | License    | Purpose          |
| --------------------------------------------- | ------------------- | ---------- | ---------------- |
| vite                                          | ^8.0.4              | MIT        | Build/dev server |
| typescript                                    | ~6.0.2              | Apache-2.0 | Type checking    |
| tailwindcss / @tailwindcss/vite               | ^4.3.0              | MIT        | Styling          |
| vitest                                        | ^4.1.3              | MIT        | Unit tests       |
| oxlint / @oxlint/binding-win32-x64-msvc       | ^1.59.0             | MIT        | Linting          |
| @vitejs/plugin-react                          | ^6.0.1              | MIT        | React plugin     |
| @types/react / @types/react-dom / @types/node | various             | MIT        | Type definitions |

## Notes

- No proprietary assets, logos, or real brand names are included. Image slots are
  `[IMAGEN: ...]` placeholders—add your own licensed assets.
- shadcn/ui base components under `src/components/ui` were generated via the
  official CLI; review their upstream license (MIT) when redistributing.
- Re-run `npm ls --depth=0` and review transitive licenses before a commercial
  release.

## Images (Pixabay)

The following images are used on the marketing home page (files in public/images/). Downloaded from Pixabay; add the exact Pixabay page URL and author for each image before publishing.

| File                        | Usage                           | Source / author                                    | License                                            |
| --------------------------- | ------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| public/images/Hero.jpg      | Home hero                       | Pixabay — URL/author: TODO (add before publishing) | Pixabay Content License (confirm on download page) |
| public/images/Overview.jpg  | Home feature: adoption overview | Pixabay — URL/author: TODO (add before publishing) | Pixabay Content License (confirm on download page) |
| public/images/Funnels.jpg   | Home feature: activation funnel | Pixabay — URL/author: TODO (add before publishing) | Pixabay Content License (confirm on download page) |
| public/images/retention.jpg | Home feature: retention         | Pixabay — URL/author: TODO (add before publishing) | Pixabay Content License (confirm on download page) |

Unused (kept in folder, not referenced): public/images/Formats.jpg, public/images/metrics.jpg.

Additional marketing images (Pixabay) used on the features page (src/assets/images/ / public/images/): 2b_hero.jpg, 2b_feature.jpg, 2b3.jpg, ormats.jpg, metrics.jpg — URL/author: TODO (add before publishing). Confirm Pixabay Content License on the download page.
