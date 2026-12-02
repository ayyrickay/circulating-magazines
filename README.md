# Circulating American Magazines ![Build Status](https://github.com/ayyrickay/circulating-magazines/actions/workflows/main.yml/badge.svg?branch=develop)

A data visualization that renders magazine circulation data. Powered primarily by `dc.js`. Visible on the [Circulating Magazines Project at JMU](https://sites.lib.jmu.edu/circulating/visualizations/)

## Run locally

1. Use a native Node.js 24 or 25 installation. On Apple silicon, the existing
   `nvm` Node 24 installation may be Intel-only. `nvm use` puts that executable
   back on your PATH, so run these commands **after** any `nvm use` command:

   ```sh
   export PATH="/opt/homebrew/bin:$PATH"
   node -p "process.arch" # should print arm64
   ```

   If it does not print `arm64`, check `command -v node` before continuing.
2. Install dependencies:
   `npm install`
3. If using PostHog locally, set both values in `.env`, then generate the
   browser config with `npm run build:config`. Repeat this command whenever
   `.env` changes.
4. Start your usual static server, for example:
   `npx live-server --port=3000 --open=/`
5. Open:
   `http://localhost:3000/`

## PostHog configuration

The site is static, including on GitHub Pages. The public PostHog project token
and host are written to `assets/js/posthog-config.js` before serving or
deploying. PHP and runtime server environment variables are not needed by the
browser. PostHog stays disabled when both values are absent.

For local analytics, copy `.env.example` to `.env` and set
`POSTHOG_PROJECT_TOKEN` and `POSTHOG_HOST`, then run `npm run build:config`.
`npm start` also runs that command automatically if you use it. The `.env`
file is ignored by Git. The generated JavaScript file is tracked so the Pages
deploy action includes it; local analytics values will appear as a change to
that file. For GitHub Pages, add both values under **Settings → Secrets and
variables → Actions → Variables → Repository variables**. The deployment
workflows read these variables and regenerate the config on each push to
`develop`. Use a PostHog **project token** (`phc_...`), never a personal API key.

## Adding and updating new titles

1. Run `npm install` to install all dependencies for the data cleaning scripts.

2. Create an `assets/data/rawData` directory and add circulation and geodata as separate files with the respective titles `<CODE>-Circulation.csv` and `<CODE>-geodata.csv`. Schemas for the CSV files TBD.

3. Use `npm run circulation-cleaner` and/or `npm run geodata-cleaner` to convert the CSVs to JSON files that are consumable by the front-end.

4. Finally, use `npm run title-generator` to update the list of titles that are rendered by the front end.

## Adding Special Notes

Special Notes can be added in the `data/constants.js` folder. It is represented as a simple JSON object, in which the key is the title code (e.g., `NEYO`) and the value is the special note. The UI will pull from this map to populate the special notes field in the visualization.
