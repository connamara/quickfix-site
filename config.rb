configure :development do
end

configure :build do
  set :http_prefix, '/quickfix-site/'
end

helpers do
  def root_url(relative_to_root)
    if relative_to_root[0]=='/'
      relative_to_root = relative_to_root[1..-1]
    end
    "#{config.http_prefix}#{relative_to_root}"
  end

  #def foo
  #  content_tag(:div, class: 'some_class') do
  #    content_tag(:div, "foo", id: "id")
  #  end
  #end

  def right_arrow
    content_tag(:svg, xmlns: 'http://www.w3.org/2000/svg', width: 15, height: 16, viewBox: '0 0 15 16', fill: 'none', class: 'right-arrow') do
      tag('path', fill: '#EC644B', d: 'M5.67135 13.0473L7.65373 15.0297L14.6834 8.00001L7.65373 0.970306L5.67135 2.95268L9.29868 6.59407H0.624023V9.40595H9.29868L5.67135 13.0473Z', open: false)
    end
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

# Build-specific configuration
# https://middlemanapp.com/advanced/configuration/#environment-specific-settings

# configure :build do
#   activate :minify_css
#   activate :minify_javascript
# end

# vim swap files
ignore /.*\.swp/
