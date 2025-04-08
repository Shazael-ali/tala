# Twig

## Blocks

### Content Block

```twig
{% content "cms.contents.default.about" %}
<div class="row">
    <div class="col-md-5">
        <p>{{ content.local.excerpt | nl2br }}</p>
    </div>
    <div class="col-md-7">
        <web-view blocks="{{ content.local.blocks | json }}"></web-view>
    </div>
</div>
{% endcontent %}
```

### Category Block

```twig
{% category 1 %} 
    <h4>{{ category.id }} - {{ category.local.title }}</h4>
{% endcategory %} 
```

### Contents Block

```twig
{% contents type="real-estate" sort="-position,local.title" limit="3" category="1" %}
    {% for content in contents %}
        <h2>{{ content.local.title | nl2br }}</h2> 
        <web-image meta="{{ content.attrs.image | json }}" fancybox></web-image>
        {% for image in content.attrs.gallery %}
            <web-image meta="{{ image | json }}" fancybox="gallery"></web-image>
        {% endfor %}
        <web-view blocks="{{ content.local.blocks | json }}"></web-view>
    {% endfor %}
{% endcontents %}
```

### Categories Block

```twig
{% categories type="real-estate" sort="local.title" limit="100" %}
    {% for category in categories %}
        <h3>{{ category.local.title }}</h3>
    {% endfor %}
{% endcategories %}
```
