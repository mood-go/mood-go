# API Documentation

[README](../README.md)
[Documentation for application development](./DEV.md)
[List of components](./COMPONENTS.md)

## themoviedb

#### Base url `https://api.themoviedb.org/3`

#### Fetch angular example

```ts
const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
const response = await firstValueFrom(
  this.http.get<TvShowResponse>(`${environment.tmdbApiUrl}/params`, {
    headers,
  }),
);
```

#### Fetch postman example

1. Choose your http method for example `GET`
2. Paste your url : `https://api.themoviedb.org/3/params`
3. Add in Headers the key `Authorization` and value `Bearer eyJ....`
   ![alt text](postman-fetch.png)

---

## Google Books

#### Base url `https://www.googleapis.com/books/v1/volumes`

#### Endpoints used

| Use          | Endpoint        | Method in `BookService` |
| ------------ | --------------- | ----------------------- |
| List (cards) | `/volumes?q=…`  | `getWithFilter()`       |
| Details      | `/volumes/{id}` | `getById()`             |

#### Fetch angular example

```ts
const headers = { 'X-Goog-Api-Key': environment.googleBooksApiKey };
const response = await firstValueFrom(
  this.http.get<unknown>(environment.bookApiURL, { headers, params }),
);
// The response is validated with zod (BookResponseSchema) before use: never trust its type
```

#### Fetch postman example

1. Choose your http method for example `GET`
2. Paste your url : `https://www.googleapis.com/books/v1/volumes?q=subject:fiction&langRestrict=fr&maxResults=20`
3. Add in Headers the key `X-Goog-Api-Key` and value `AIza....`
4. Add in Headers the key `Referer` and value `http://localhost:4200/` (the key is limited at [local](http://localhost:4200/))
   ![alt text](ex-fetch-API-book.png)

#### Required fields for an API call

| Field            | Where  | Required                | Notes                                                |
| ---------------- | ------ | ----------------------- | ---------------------------------------------------- |
| `X-Goog-Api-Key` | header | yes (in practice)       | Key from the env variable, never written in the code |
| `q`              | query  | yes for `/volumes`      | Search text; no `q` → error 400                      |
| `{id}`           | path   | yes for `/volumes/{id}` | Google volume id (e.g. `zyTCAlFPjgYC`), not the ISBN |

#### Filtering (list request)

Parameters sent by `fetchWithFilter(filter, search)`:

| Parameter      | Value                                            | Why                                                |
| -------------- | ------------------------------------------------ | -------------------------------------------------- |
| `q`            | `<keyword> subject:"<genre>" subject:"<genre>"…` | Keyword and genres are combined in the query text  |
| `orderBy`      | `newest` or `relevance` (from `filter.sortBy`)   | Only values accepted by Google Books               |
| `printType`    | `books`                                          | Excludes magazines                                 |
| `langRestrict` | `fr`                                             | Books in French only (ISO 639-1 code)              |
| `maxResults`   | `20` (`BOOKS_PER_PAGE`)                          | Results per page                                   |
| `startIndex`   | `(pageNumber - 1) * BOOKS_PER_PAGE`              | Pagination: index of the first result, starts at 0 |

How `q` is built:

| Keyword  | Genres checked   | `q` sent                                              |
| -------- | ---------------- | ----------------------------------------------------- |
| —        | —                | `subject:"fiction"` (default)                         |
| —        | Romans           | `subject:"fiction"`                                   |
| `potter` | —                | `potter`                                              |
| `potter` | Romans, Jeunesse | `potter subject:"fiction" subject:"juvenile fiction"` |

- Genres: the `id` of each genre in `MEDIA_TYPE_SLUG.book.genreToKeep` is a Google Books category in English (`fiction`, `juvenile fiction`, `comics & graphic novels`…), used with `subject:`.
- Sort: any other value than `newest` / `relevance` (e.g. the TMDB default `popularity.desc`) falls back to `newest`.
- Unlike movies and TV shows, **keyword, genres and sort can be combined** for books: a search does not reset the filters.

#### Limitations

- `maxResults`: 40 maximum per request (default 10).
- `totalItems` is an **estimate** that changes between pages: the default search announced 38 pages but only 36 contained books (measured on 2026-12-16), hence `MAX_BOOK_PAGES = 36`.
- No dedicated genre parameter: genres only go through the query text (`subject:`).
- Several `subject:` terms broaden the search (OR): checking more genres returns more books (unlike TMDB `with_genres`, where `,` means AND).
- Sort: only `relevance` or `newest` (no sort by rating or popularity).
- Daily quota per API key (default 1,000 requests/day): check it in the Google Cloud console. The cache in `BookService` limits repeated calls.
- Without an API key, calls share an anonymous quota that is often exhausted (error `429 Quota exceeded`): the `X-Goog-Api-Key` header is required in practice.
- Many fields are often missing (`averageRating`, `retailPrice`, `imageLinks`…): every mapped field is `nullable`.

---

## Standardization of types

| global             | books (Google Books)                                                 | movies (TMDB `/movie/{id}`)               | TV shows (TMDB `/tv/{id}`)                       |
| ------------------ | -------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------ |
| title              | `volumeInfo.title`                                                   | `title`                                   | `name`                                           |
| author             | `volumeInfo.authors[]`                                               | `credits.crew[]` where `job = "Director"` | `created_by[].name`                              |
| releaseDate        | `volumeInfo.publishedDate`                                           | `release_date`                            | `first_air_date`                                 |
| duration           | `volumeInfo.pageCount` (pages, `0` → `null`)                         | `runtime` (minutes)                       | `episode_run_time[]` or `number_of_seasons`      |
| description        | `volumeInfo.description`                                             | `overview`                                | `overview`                                       |
| image_url          | `volumeInfo.imageLinks.thumbnail` (`http` → `https`, fallback image) | `poster_path`                             | `poster_path`                                    |
| genres             | `volumeInfo.categories[]`                                            | `genres[].name`                           | `genres[].name`                                  |
| provider_url       | `null` (buy link moved to `bookInfo.buyUrl`)                         | `watch/providers` → `results.FR.link`     | `watch/providers` → `results.FR.link`            |
| casting            | not applicable                                                       | `credits.cast[]`                          | `aggregate_credits.cast[]` (or `credits.cast[]`) |
| rating             | `null` (not mapped yet, `volumeInfo.averageRating` /5 available)     | `vote_average` (/10)                      | `vote_average` (/10)                             |
| bookInfo.publisher | `volumeInfo.publisher`                                               | not applicable                            | not applicable                                   |
| bookInfo.price     | `saleInfo.retailPrice.amount` (only if `FOR_SALE`)                   | not applicable                            | not applicable                                   |
| bookInfo.currency  | `saleInfo.retailPrice.currencyCode` (ISO 4217, e.g. `EUR`)           | not applicable                            | not applicable                                   |
| bookInfo.buyUrl    | `saleInfo.buyLink` (only if `FOR_SALE`)                              | not applicable                            | not applicable                                   |

## Notes

### Books (Google Books)

- `authors` is an array: join the names or keep the first one.
- `buyLink` only exists when `saleInfo.saleability = "FOR_SALE"`: otherwise `bookInfo.buyUrl` is `null`.
- `publishedDate` has a variable format (`1942`, `1942-05`, `1942-05-19`): store it as a `String`.
- `description` may contain HTML.
- `imageLinks` URLs use `http://`: switch them to `https://`.
- `imageLinks` can be missing entirely: plan a placeholder cover. Bigger sizes (`small`, `medium`, `large`) are only returned by `/volumes/{id}`, not by search results.
- `categories` are in English and use a path format (`"Fiction / Literary"`): split on `/` or map them to your own genres.
- `bookInfo` is `null` for movies and TV shows: it only groups the book-specific fields.

### Movies / TV shows (TMDB)

- TV shows: the title is `name` (not `title`) and the date is `first_air_date` (not `release_date`).
- Director and cast: add `?append_to_response=credits` (or `aggregate_credits` for TV shows).
- `episode_run_time` is often an empty array: handle `null`.
- `poster_path` is only a relative path (`/abc123.jpg`): prefix it with `https://image.tmdb.org/t/p/w500` (other sizes: `w185`, `w342`, `original`…). Can be `null`.
- `genres` is an array of `{ id, name }`: `name` is in French with `language=fr-FR`.
- `watch/providers` points to a TMDB page listing the platforms, not a direct link to Netflix. Data comes from JustWatch: attribution required.
- Add `?language=fr-FR` to get the title and overview in French.

### Global

- `rating`: use a single scale (e.g. out of 10 → Google Books × 2).
- `genres`: books and movies don't share the same genre list. Either store them as raw text or create your own `genre` table and map each source to it.
- Any field can be `null`: use object types in the DTO (`Double`, `Integer`).
