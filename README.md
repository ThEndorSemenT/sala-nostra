# sn-meet (working name)

Landing page and payments for a meetings service competing with Zoom, Teams, Google Meet and tl;dv. No database.

Status: a placeholder home page only.

Notes: [docs/README.md](docs/README.md).

## Start

    bundle install
    bin/rails server

## Before deploying

- No credentials were copied: run `bin/rails credentials:edit`, or set `SECRET_KEY_BASE`.
- Set the repository in `config/deploy.rb` and add `config/deploy/production.rb`.
