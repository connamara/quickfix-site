configure :development do
end

configure :build do
  set :http_prefix, '/quickfix-site/'
end

helpers do
  def root_url(relative_to_root)
    if relative_to_root[0]=='/'
      relative_to_root = relative_to_root[1..-1] #chop off first char
    end
    "#{config.http_prefix}#{relative_to_root}"
  end

  def right_arrow
    content_tag(:svg, xmlns: 'http://www.w3.org/2000/svg', width: 15, height: 16, viewBox: '0 0 15 16', fill: 'none', class: 'right-arrow') do
      tag('path', fill: '#EC644B', d: 'M5.67135 13.0473L7.65373 15.0297L14.6834 8.00001L7.65373 0.970306L5.67135 2.95268L9.29868 6.59407H0.624023V9.40595H9.29868L5.67135 13.0473Z', open: false)
    end
  end

  def download_icon
    content_tag(:svg, xmlns: 'http://www.w3.org/2000/svg', width: 17, height: 16, viewBox: '0 0 17 16', fill: 'none', class: 'download-icon') do
      tag('path', fill: 'white', d: 'M12.9115 14.6666H3.57812V13.3333H12.9115V14.6666ZM8.24479 11.9999L4.24479 7.99992L5.18479 7.05992L7.57812 9.44659V1.33325H8.91146V9.44659L11.3048 7.05992L12.2448 7.99992L8.24479 11.9999Z')
    end
  end

  def arrow_up_right
    content_tag(:svg, xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', class: 'arrow-up-right') do
      tag('path', fill: '#EC644B', stroke: '#EC644B', 'stroke-width': 0.5, d: 'M16.7302 9.05237L16.736 12.0005L16.7365 12.25H16.986H19H19.25V12V5V4.75H19H12H11.75V5V7.014V7.26351L11.9995 7.264L14.9476 7.26981L4.82322 17.3942L4.64645 17.571L4.82322 17.7478L6.25222 19.1768L6.429 19.3536L6.60578 19.1768L16.7302 9.05237Z', open: false)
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
