require_relative "boot"

require "rails"
# No database: Active Record, Active Storage and Action Cable are left out.
require "active_model/railtie"
require "active_job/railtie"
require "action_controller/railtie"
require "action_mailer/railtie"
require "action_view/railtie"
require "rails/test_unit/railtie"

Bundler.require(*Rails.groups)

module SnMeet
  class Application < Rails::Application
    config.load_defaults 8.1
    config.i18n.available_locales = [ :en, :"pt-PT" ]
    config.i18n.default_locale = :en
    config.i18n.fallbacks = [ :en ]
    config.autoload_lib(ignore: %w[assets tasks])
    config.generators.system_tests = nil
  end
end
