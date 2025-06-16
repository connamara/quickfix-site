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

The site is wrtten in [Haml](https://haml.info/), which is a compile-to-HTML markup language that
is very easy to read and maintain.  It is implemented in Ruby, but
**you don't need to learn Ruby** (in most cases) to contribute to this site.
*If you can run a Docker container, then you won't even need to install Ruby!*

A Ruby gem (i.e. library) called [Middleman](https://middlemanapp.com/)
processes the Haml and generates the HTML site that is actually displayed.

The Haml source is in `source/`.  This is what you edit.

* [Haml language reference](https://haml.info/docs/yardoc/file.REFERENCE.html)

The destination of the generated site code is `docs/`.
The site is hosted by GitHub Pages, which serves **ONLY** files
from within this directory.


## Setup Ruby and gems

If you are a Rubyist, you already know how Bundler and stuff works.
You know what to do.
Check the Dockerfile to see what version of Ruby this is currently using.

### Not a Rubyist?  Or maybe you are, but you don't want to deal with another Ruby install?

No problem, you can use a Docker-based Ruby!

You might want to use Docker if:

* you're not a Rubyist
* you're on a Mac, which is sometimes fiddly with Ruby
* you just don't want to deal with any installation nonsense

The included `docker-compose.yml` specifies a
container with a proven Ruby and installs the dependencies
needed to have you running a dev site in no time.

(This document is not going to teach you Docker.
The following commands are for quick setup reference.
The teardown is on you.)

**Build the docker image**  
`docker compose up`

**Open a bash shell on the image**  
`docker exec -it quickfix-site-ruby /bin/bash`

**Then install the Ruby gems**  
`bash> bundle install`

This docker config mounts this repo's root dir to `app/` and maps
the Middleman server port 4567 to your host 4567.

### 


## How to preview your changes

Run the Middleman dev server, which regenerates the site on every request:

```
# (If using docker, run this in your docker bash shell)
bundle exec middleman server
```

Point your browser at `http://localhost:4567` to see the site.


## To build the site for deployment

GitHub Pages does not do any Haml processing; it only serves files that are committed in `docs/`.

Therefore, to deploy a site update, you first need to
run the Middleman builder and generate the HTML files,
then commit the changes to `docs/`.

Run this command to generate the HTML site:

```
# (If using docker, run this in your docker bash shell)
bundle exec middleman build
```


## To submit a change

Just create a PR!


## To deploy

GitHub Pages will serve the site using the content in `docs/` that is on branch `main`.  Any PR that is merged by a project maintainer will automatically go live!


## Any questions?

Submit an issue or reach out to Grant Birchmeier:
[@gbirchmeier](https://github.com/gbirchmeier)
