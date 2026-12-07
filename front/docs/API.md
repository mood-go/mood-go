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

1. Choice your http method for example `GET`
2. Past your url : `https://api.themoviedb.org/3/params`
3. Add in Headers the key `Authorization` and value `Bearer eyJ....`
   ![alt text](postman-fetch.png)

---

## Standardization of types

| global       | books (Google Books)                                | movies (TMDB `/movie/{id}`)               | TV shows (TMDB `/tv/{id}`)                       |
| ------------ | --------------------------------------------------- | ----------------------------------------- | ------------------------------------------------ |
| title        | `volumeInfo.title`                                  | `title`                                   | `name`                                           |
| author       | `volumeInfo.authors[]`                              | `credits.crew[]` where `job = "Director"` | `created_by[].name`                              |
| releaseDate  | `volumeInfo.publishedDate`                          | `release_date`                            | `first_air_date`                                 |
| duration     | not applicable (or `volumeInfo.pageCount`)          | `runtime` (minutes)                       | `episode_run_time[]` or `number_of_seasons`      |
| description  | `volumeInfo.description`                            | `overview`                                | `overview`                                       |
| image_url    | `volumeInfo.imageLinks.thumbnail`                   | `poster_path`                             | `poster_path`                                    |
| genres       | `volumeInfo.categories[]`                           | `genres[].name`                           | `genres[].name`                                  |
| provider_url | `saleInfo.buyLink` (fallback `volumeInfo.infoLink`) | `watch/providers` → `results.FR.link`     | `watch/providers` → `results.FR.link`            |
| casting      | not applicable                                      | `credits.cast[]`                          | `aggregate_credits.cast[]` (or `credits.cast[]`) |
| rating       | `volumeInfo.averageRating` (/5, often missing)      | `vote_average` (/10)                      | `vote_average` (/10)                             |

## Notes

### Books (Google Books)

- `authors` is an array: join the names or keep the first one.
- `buyLink` only exists when `saleInfo.saleability = "FOR_SALE"`: use `infoLink` as a fallback.
- `publishedDate` has a variable format (`1942`, `1942-05`, `1942-05-19`): store it as a `String`.
- `description` may contain HTML.
- `imageLinks` URLs use `http://`: switch them to `https://`.
- `imageLinks` can be missing entirely: plan a placeholder cover. Bigger sizes (`small`, `medium`, `large`) are only returned by `/volumes/{id}`, not by search results.
- `categories` are in English and use a path format (`"Fiction / Literary"`): split on `/` or map them to your own genres.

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
