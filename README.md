# quickfix-site
Web site for the various QuickFIX ports

Deployed site is: https://connamara.github.io/quickfix-site/


## Contributing

Outside developers of QF/n and QF/C++ are welcome to submit
PRs to the documentation pages for those particular engine ports, as this site
hosts the main documentation resources for those.

The QF/n and QF/C++ doc directories are:

* `source/c/documentation`
* `source/n/documentation`

The rest of the site is not intended for outside contributions
(though we would not reject typo corrections if you spot something).


## How this site works

The site is wrtten in HAML, and a Ruby gem called Middleman
processes the HAML to generate the HTML site that is actually displayed.

The HAML source is in `source/`.  This is what you edit.

The destination of the generated site code is `docs/`.
The site is hosted by github pages, which **ONLY** serves files
from within this directory.


## Setup Ruby and gems

You'll need to use Ruby to develop this site.

If you are a Rubyist, you already know how Bundler and stuff works.  Do that.
Check the Dockerfile to see what version of Ruby this is currently using.

### (Maybe you want to use the Ruby from this Dockerfile)

Sometimes installing/managing Ruby can be annoying.

You might want to use this Dockerfile if:

* you're not a Rubyist
* you're on a Mac, which is sometimes fiddly with Ruby
* you just don't want to deal with any installation nonsense

The included Docker-Compose file contains an
image with a proven Ruby and installs the dependencies
needed to have you running a dev site in no time.

(This document is not going to teach you Docker.  The following commands are
just for quick reference in setup.  The teardown is on you.)

**Build the docker image**  
`docker-compose -f docker-compose.yml up --build`

**Open a bash shell on the image**
`docker exec -it quickfix-site-ruby /bin/bash`

**Then install the Ruby gems**
`bash> bundle install`

This image mounts this repo dir to `app/` and maps
the Middleman server port 4567 to your host 4567.

In the documentation that follows,
any Ruby commands can be run from a shell on this docker image.

### 


## How to preview your changes

Run the Middleman dev server, which regenerates the site on every request:

```
bundle exec middleman server
```

Point your browser at `http://localhost:4567` to see the site.


## To build the site for deployment

Github-pages does not do any HAML processing; it only serves files that are committed in `docs/`.

Therefore, to deploy a site update, you first need to run the Middleman builder,
then commit the changes to `docs/`.

Run this command:

```
bundle exec middleman build
```


## To deploy

Github-pages will serve the site using the content in 'docs/' that is on branch `main`,
so deployment is as easy as merging a PR to this branch.

## Any questions?

Submit an issue or reach out to Grant Birchmeier: @gbirchmeier

