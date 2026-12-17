# List of components

[README](../README.md)
[API Documentation](./API.md)
[Documentation for application development](./DEV.md)

## Loading failed

### How do you use

Parent HTML

```html
<app-loading-failed pageName="NAME" />
```

import LoadingFailed into component `.ts` file

```ts
imports: [LoadingFailed],
```

Result :
![result](image.png)

## Button

### How do you use

Parent HTML

```html
    <app-button text="Autre idée" btnStyle="ghost" iconPosition="left">
      <svg
        icon // WARNING add attribute icon in your img or svg
        ....
      </svg>
    </app-button>
```

Import Button into component `.ts` file

```ts
  imports: [RouterLink, Button],
```

Possible type : `ghost` `primary` `outline`
default type `primary`

Result :

![result](image-1.png)

## Modal

### How do you use

Parent html

```html
<button (click)="open()">open</button> @if (isOpen()) {
<app-modal [isOpen]="isOpen"> <h1>Hello</h1> </app-modal> }
```

Parent ts

```ts
@Component({
  imports: [RouterLink, Modal],
  ...
})
export class ClassName {
  isOpen = signal(false);
  open() {
    this.isOpen.set(true)
  }
}
```

## Dashboard sidebar

Parent html

```html
<app-dash-sidebar />
```

Parent ts

```ts
  imports: [DashSidebar],
```
