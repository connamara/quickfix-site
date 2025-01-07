# quickfix-site
Web site for the various QuickFIX ports

Deployed site is: https://connamara.github.io/quickfix-site/

The HAML source is in `source/`.

Use Middleman to create the website in `docs/`.

(Github only looks at `docs/`, so you have to commit that to publish.)

## to build

```
> bundle install
> bundle exec middleman build
```

## for development:

This command will run a server at `http://localhost:4567` and always serve your latest changes:

```
> bundle exec middleman server
```


# Page structure notes:

The header is fixed-positioned (i.e. taken out of the regular html element flow).  
When the scroll is at the top of the page, it is transparent.  
When scrolled down, it becomes solid-colored (to the hero bg color).  

The "hero" section is the dark-blue section at the top of each page.  
You know that diagonal light-blue drip image on the top left?  That's in the hero's style, not the header.

The "main" section is the white-bg area under the hero.
