# Agent guide

Read `docs/README.md` before changing behaviour. `sn-meet` is a placeholder name.

This app is only the landing page and payments for a meetings product that a colleague builds and runs.

- No database. Don't add Active Record or anything that needs one.
- The meeting platform is not in this repository. Only advertise features confirmed to work.
- Never handle card details here: use the payment provider's hosted checkout.
- Run `bin/rails test`, `bin/rubocop`, and `bin/brakeman` before handing off.
- Record product and architecture decisions in `docs/`.
