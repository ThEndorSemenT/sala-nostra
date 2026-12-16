# config valid for current version and patch releases of Capistrano
lock "~> 3.20.1"

set :application, "sn-meet" # TODO: final name
set :repo_url, "TODO"

# Default branch is :master
# ask :branch, `git rev-parse --abbrev-ref HEAD`.chomp
set :branch, "main"

# Default deploy_to directory is /var/www/my_app_name
set :deploy_to, "/var/www/sn-meet"

set :rbenv_type, :user
set :rbenv_ruby, File.read(File.expand_path("../.ruby-version", __dir__)).strip.delete_prefix("ruby-")
set :rails_env, "production"
set :bundle_path, -> { shared_path.join("bundle") }

# Reserve a different localhost port for each application on this VPS.
# The shared Puma config must bind this address; puma_bind alone does not
# configure Puma when systemd starts it (see docs/operations.md).
set :puma_bind, "tcp://127.0.0.1:3000"
set :puma_systemctl_user, :user
# Enable lingering once with sudo on the VPS, not during automated deployments.
set :puma_enable_lingering, false
set :puma_service_unit_env_files, -> { [ shared_path.join("config/production.env").to_s ] }
set :puma_systemd_watchdog_sec, 30

# Default value for :format is :airbrussh.
# set :format, :airbrussh

# You can configure the Airbrussh format using :format_options.
# These are the defaults.
# set :format_options, command_output: true, log_file: "log/capistrano.log", color: :auto, truncate: :auto

# Default value for :pty is false
# set :pty, true

# Default value for :linked_files is []
# Check the systemd environment file during deploy:check, before restarting Puma.
append :linked_files, "config/master.key", "config/puma.rb", "config/production.env"

# Default value for linked_dirs is []
append :linked_dirs,
  "log",
  "tmp/pids",
  "tmp/cache",
  "tmp/sockets"

# Default value for default_env is {}
# set :default_env, { path: "/opt/ruby/bin:$PATH" }

# Default value for local_user is ENV['USER']
# set :local_user, -> { `git config user.name`.chomp }

# Default value for keep_releases is 5
set :keep_releases, 3

# Uncomment the following to require manually verifying the host key before first deploy.
# set :ssh_options, verify_host_key: :secure
