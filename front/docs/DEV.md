# Documentation for application development

[README](../README.md)
[API Documentation](./API.md)
[List of components](./COMPONENTS.md)

## Use the environment files

1. In the `environments` folder, copy `environment.development.example.ts` and `environment.example.ts`.
2. Remove the word `example` from the copied files' names. Result: `environment.development.ts` and `environment.ts`.
3. Fill in all the empty values, such as API keys, access tokens, etc.

---

## Example of `environments` file

```ts
export const environment = {
  production: false,
<<<<<<< HEAD
  tmdbApiTokenAccess:
    'ey...',
=======
  tmdbApiTokenAccess: 'ey...',
>>>>>>> development
  tmdbApiUrl: 'https://api.themoviedb.org/3/',
};
```
