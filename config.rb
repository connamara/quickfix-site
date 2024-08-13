# comment this out for local dev!
set :http_prefix, '/quickfix-site/'

helpers do
  def root_url(relative_to_root)
    if relative_to_root[0]=='/'
      relative_to_root = relative_to_root[1..-1]
    end
    "#{config.http_prefix}#{relative_to_root}"
  end
end



# Activate and configure extensions
# https://middlemanapp.com/advanced/configuration/#configuring-extensions

set :build_dir, 'docs' # must use 'docs' for github-pages

activate :autoprefixer do |prefix|
  prefix.browsers = "last 2 versions"
end

# Layouts
# https://middlemanapp.com/basics/layouts/

# Per-page layout changes
page '/*.xml', layout: false
page '/*.json', layout: false
page '/*.txt', layout: false

# With alternative layout
# page '/path/to/file.html', layout: 'other_layout'

# Proxy pages
# https://middlemanapp.com/advanced/dynamic-pages/

# proxy(
#   '/this-page-has-no-template.html',
#   '/template-file.html',
#   locals: {
#     which_fake_page: 'Rendering a fake page with a local variable'
#   },
# )

# Helpers
# Methods defined in the helpers block are available in templates
# https://middlemanapp.com/basics/helper-methods/

# helpers do
#   def some_helper
#     'Helping'
#   end
# end

# Build-specific configuration
# https://middlemanapp.com/advanced/configuration/#environment-specific-settings

# configure :build do
#   activate :minify_css
#   activate :minify_javascript
# end

# vim swap files
ignore /.*\.swp/
