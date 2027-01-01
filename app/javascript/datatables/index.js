window.showLoadingRow = function (elm, cs) {
  var loadingRow = `<tr id="loading-row"><td colspan="${cs}" class="text-center"><div class="spinner-border text-primary" role="status"><span class="sr-only">Loading...</span></div></td></tr>`;
  $(`${elm} tbody`).html(loadingRow);
}

window.hideLoadingRow = function () {
  $('#loading-row').remove();
}

window.dtFinalTouch = function (table) {
  var $wrapper = $(table).closest('.dataTables_wrapper');
  var $card = $wrapper.closest('.card');

  var $filter = $wrapper.find('.dataTables_filter');
  $filter.find('label').contents().filter(function () { return this.nodeType === 3; }).remove();
  $filter.find('input[type="search"]').attr('placeholder', 'Search...');
  $card.find('.search-input').first().append($filter);

  var $footer = $card.find('.dt-custom-footer').first();
  $footer.append($wrapper.find('.dataTables_length').addClass('align-content-center'));
  $footer.append($wrapper.find('.dataTables_info').addClass('align-content-center'));
  $footer.append($wrapper.find('.dataTables_paginate'));
}

$.extend(true, $.fn.dataTable.defaults, {
  pagingType: 'numbers',
  language: {
    search: ' ',
    searchPlaceholder: 'Search...',
    lengthMenu: '_MENU_ entries',
    info: 'Showing _START_ to _END_ of _TOTAL_ entries'
  }
});
