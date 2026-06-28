# Faith Forward

A self-contained Bible reading, study, prayer, and devotional web app. Five complete public-domain translations are included for offline reading:

- King James Version (KJV)
- World English Bible (WEB)
- American Standard Version (ASV)
- Young's Literal Translation (YLT)
- Bible in Basic English (BBE)

## Run it

For the Bible data to load, serve this folder with any local web server. For example:

```powershell
python -m http.server 8080 --directory .
```

Then open `http://localhost:8080`.

Colored verse highlights, notes, prayer intentions, translation choice, reading position, and reflections are saved locally in the browser.

## Bible text

The Bible texts are public domain and sourced from the datasets maintained by the `scrollmapper/Bible_Databases` project. The dataset repository is distributed under GPL-3.0-or-later; see `DATA-LICENSE.md`.
