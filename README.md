# Awesome Free APIs For Developers 2026

A curated list of 25 genuinely free APIs for developers — most need **no API key**. Build projects, learn fetch/AJAX, and ship demos fast.

⭐ Star this repo to bookmark it and help other developers find it.

| # | API | What it does | Key? |
|---|---|---|---|
| 1 | [JSONPlaceholder](https://jsonplaceholder.typicode.com) | Fake REST API for testing | No |
| 2 | [Open-Meteo](https://open-meteo.com) | Weather forecast | No |
| 3 | [REST Countries](https://restcountries.com) | Country data | No |
| 4 | [Frankfurter](https://www.frankfurter.app) | Currency exchange rates | No |
| 5 | [Open Library](https://openlibrary.org/developers/api) | Books data | No |
| 6 | [PokeAPI](https://pokeapi.co) | Pokemon data | No |
| 7 | [Dog CEO](https://dog.ceo/dog-api) | Random dog images | No |
| 8 | [Cat Facts](https://catfact.ninja) | Cat facts | No |
| 9 | [Advice Slip](https://api.adviceslip.com) | Random advice | No |
| 10 | [Bored API](https://www.boredapi.com) | Activity ideas | No |
| 11 | [Agify](https://agify.io) | Predict age from name | No |
| 12 | [Genderize](https://genderize.io) | Predict gender from name | No |
| 13 | [Nationalize](https://nationalize.io) | Predict nationality | No |
| 14 | [IPify](https://www.ipify.org) | Your public IP | No |
| 15 | [ExchangeRate.host](https://exchangerate.host) | Exchange rates | Key |
| 16 | [CoinGecko](https://www.coingecko.com/en/api) | Crypto prices | Key |
| 17 | [GitHub API](https://docs.github.com/en/rest) | Repos, users, issues | Optional |
| 18 | [Wikipedia API](https://www.mediawiki.org/wiki/API:Main_page) | Encyclopedia content | No |
| 19 | [OpenStreetMap Nominatim](https://nominatim.org) | Geocoding | No |
| 20 | [Random User](https://randomuser.me) | Fake user profiles | No |
| 21 | [DummyJSON](https://dummyjson.com) | Fake products/users | No |
| 22 | [Fake Store API](https://fakestoreapi.com) | E-commerce test data | No |
| 23 | [JokeAPI](https://jokeapi.dev) | Jokes | No |
| 24 | [Quotable](https://github.com/lukePeavey/quotable) | Quotes | No |
| 25 | [Sunrise Sunset](https://sunrise-sunset.org/api) | Sun times | No |

## Quick example (JavaScript)
```js
const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
console.log(await res.json());
```
More runnable examples in `examples/`.

## Tips
- Respect rate limits and each API's terms.
- Cache responses; don't hammer free services.
- Never expose secret keys in frontend code.

## Contributing
Add an API with: name, real link, one-line description, key requirement. Broken links will be removed.

## License
MIT
