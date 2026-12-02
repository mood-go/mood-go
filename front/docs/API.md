# API Documentation

[README](../README.md)
[Documentation for application development](./DEV.md)

## themoviedb

#### Base url `https://api.themoviedb.org/3`

#### Fetch angular example

```ts
const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
const response = await firstValueFrom(
  this.http.get<TvShowResponse>(`${environment.tmdbdApiUrl}/params`, {
    headers,
  }),
);
```

#### Fetch postman example

1. Choice your http method for example `GET`
2. Past your url : `https://api.themoviedb.org/3/params`
3. Add in Headers the key `Authorization` and value `Bearer eyJ....`
   ![alt text](postman-fetch.png)
