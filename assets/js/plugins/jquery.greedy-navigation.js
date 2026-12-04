/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav > .greedy-nav__toggle');
var $vlinks = $('#site-nav .visible-links');
var $vlinks_persist_tail = $vlinks.children("*.persist.tail");
var $hlinks = $('#site-nav .hidden-links');

function updateNav() {
  // Measure the complete menu at the current width before deciding what to hide.
  var $hiddenItems = $hlinks.children();
  if ($vlinks_persist_tail.length > 0) {
    $hiddenItems.insertBefore($vlinks_persist_tail);
  } else {
    $hiddenItems.appendTo($vlinks);
  }

  var availableSpace = $nav.width();
  if ($vlinks.width() > availableSpace) {
    $btn.removeClass('hidden');
    availableSpace -= $btn.width() + 30;
    var $items = $vlinks.children(':not(.persist)');
    while ($vlinks.width() > availableSpace && $items.length > 0) {
      $items.last().prependTo($hlinks);
      $items = $items.slice(0, -1);
    }
  }

  var hiddenCount = $hlinks.children().length;
  if (hiddenCount === 0) {
    $btn.addClass('hidden').removeClass('close').attr('aria-expanded', 'false');
    $hlinks.addClass('hidden');
  }

  $btn.attr('count', hiddenCount);

  // update masthead height and the body/sidebar top padding
  var mastheadHeight = $('.masthead').height();
  $('body').css('padding-top', mastheadHeight + 'px');
  if ($(".author__urls-wrapper button").is(":visible")) {
    $(".sidebar").css("padding-top", "");
  } else {
    $(".sidebar").css("padding-top", mastheadHeight + "px");
  }

}

// Window listeners

$(window).on('resize', function () {
  updateNav();
});
screen.orientation.addEventListener("change", function () {
  updateNav();
});

$btn.on('click', function () {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close').attr('aria-expanded', !$hlinks.hasClass('hidden'));
});

updateNav();
