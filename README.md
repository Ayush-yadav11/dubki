# Dubki

A daily trivia game about India. Seven questions, 25 seconds each; rarer answers dive deeper into the stepwell.

Play it at **https://ayush-yadav11.github.io/dubki/**

It is a plain static site: no build step, no server, no keys. Open `index.html` in a browser to play.

## Put it online with GitHub Pages

1. Push these files to the root of a repository.
2. In the repository, open Settings > Pages, choose "Deploy from a branch", then your branch and `/ (root)`.

## Files

- `prompts.js`: the questions and answers. The format is explained at the top of the file.
- `match.js`: checks typed answers in English, Hinglish and Hindi.
- `game.js`: rules, screens and wording. Settings are at the top.
- `scene.js`: the drawing of the stepwell.
- `style.css`, `index.html`: layout and page.

## Good to know

- There are 112 questions across seven packs, 13 to 22 in each. The daily takes one question from each pack, so a question does not come round again for thirteen days.
- Answer rarity is an editorial guess, not player data.
- Streaks and results are saved in each player's browser only.
- Fonts load from Google Fonts; without them the game uses system fonts.

## Adding questions

Add a block to the end of a pack in `prompts.js`, following the format at the top of the file: a `?` line with the id and the English and Hindi question, then five lines numbered 1 to 5 from the most common answer to the rarest. Separate spellings and accepted variants with `=`. Keep the Hindi line filled in, and keep an answer in one tier only.
