// Entry point for the build script in your package.json
// import "@hotwired/turbo-rails"
// import "./controllers"
import "./libs/bootstrap_selector_patch"

import * as bootstrap from "bootstrap"
window.bootstrap = bootstrap

import "./template/jquery"
import select2 from "select2"
import "./template"
import "./function"
import "./datatables"

select2(window, window.jQuery)

$(document).ready(function() {
  feather.replace()
})
