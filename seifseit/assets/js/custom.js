// Put custom JavaScript code in this file

$(document).ready(function () {
  'use strict';

  // Triple filter support: category + tag + language with logical AND
  // Detect pages with all three filter groups
  var $categoryFilter = $('input[name="filter-category"]');
  var $tagFilter = $('input[name="filter-tag"]');
  var $languageFilter = $('input[name="filter-language"]');

  if ($categoryFilter.length > 0 && $tagFilter.length > 0 && $languageFilter.length > 0) {
    var containerEl = document.querySelector('.dual-filter-wrapper');
    if (containerEl && window.Shuffle) {
      var myShuffle = new Shuffle(containerEl, {
        itemSelector: '.shuffle-item',
        buffer: 1
      });

      function applyCombinedFilter() {
        var category = $('input[name="filter-category"]:checked').val() || 'all';
        var tag = $('input[name="filter-tag"]:checked').val() || 'all';
        var language = $('input[name="filter-language"]:checked').val() || 'all';

        myShuffle.filter(function (item) {
          var categories = [];
          var tags = [];
          var languages = [];

          try {
            categories = JSON.parse(item.getAttribute('data-categories') || '[]');
            tags = JSON.parse(item.getAttribute('data-tags') || '[]');
            languages = JSON.parse(item.getAttribute('data-languages') || '[]');
          } catch (e) {
            return false;
          }

          var categoryMatch = (category === 'all') || categories.indexOf(category) !== -1;
          var tagMatch = (tag === 'all') || tags.indexOf(tag) !== -1;
          var languageMatch = (language === 'all') || languages.indexOf(language) !== -1;

          return categoryMatch && tagMatch && languageMatch;
        });
      }

      // Update active state on labels
      $('input[name="filter-category"], input[name="filter-tag"], input[name="filter-language"]').on('change', function () {
        var name = $(this).attr('name');
        $('input[name="' + name + '"]').closest('label').removeClass('active');
        $(this).closest('label').addClass('active');
        applyCombinedFilter();
      });

      // Initial filter
      applyCombinedFilter();
    }
  }
});
