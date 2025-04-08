# Native Web Component

## Icon

```html
<web-icon path="mdiAccount" slot="button"></web-icon>
```

## Editor Web View

```html
<web-view blocks="{{ content.model.local.blocks | json }}"></web-view>
```

## Image

```html
<web-image meta="{{ content.attrs.image | json }}" fancybox></web-image>
{% for image in content.attrs.gallery %}
    <web-image meta="{{ image | json }}" fancybox="gallery"></web-image>
{% endfor %}
```

## OffCanvas

```html
<web-offcanvas>
    <web-icon path="mdiAccount" slot="button"></web-icon>
    <h2 slot="title">Title Here...</h2>
    <ul>
        <li>
            <a href="{{ "/panel/index" | url }}">
                Home
            </a>
        </li>
    </ul>
</web-offcanvas>
```
