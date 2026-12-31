document.addEventListener('page:loaded', () => {

  /**
   * Wrap images with fancybox.
   */
  document.querySelectorAll('.post-body :not(a) > img, .post-body > img').forEach(element => {
    const $image = $(element);
    const imageLink = $image.attr('data-src') || $image.attr('src');
    const imageWrapLink = document.createElement('a');
    imageWrapLink.className = 'fancybox fancybox.image';
    if (imageLink) {
      imageWrapLink.setAttribute('href', imageLink);
    }
    imageWrapLink.setAttribute('itemscope', '');
    imageWrapLink.setAttribute('itemtype', 'http://schema.org/ImageObject');
    imageWrapLink.setAttribute('itemprop', 'url');
    const $imageWrapLink = $image.wrap(imageWrapLink).parent('a');
    if ($image.is('.post-gallery img')) {
      $imageWrapLink.attr('data-fancybox', 'gallery').attr('rel', 'gallery');
    } else if ($image.is('.group-picture img')) {
      $imageWrapLink.attr('data-fancybox', 'group').attr('rel', 'group');
    } else {
      $imageWrapLink.attr('data-fancybox', 'default').attr('rel', 'default');
    }

    const imageTitle = $image.attr('title') || $image.attr('alt');
    if (imageTitle) {
      // Do not append image-caption if pandoc has already created a figcaption
      if (!$imageWrapLink.next('figcaption').length) {
        const imageCaption = document.createElement('p');
        imageCaption.className = 'image-caption';
        imageCaption.textContent = imageTitle;
        $imageWrapLink.append(imageCaption);
      }
      // Make sure img title tag will show correctly in fancybox
      $imageWrapLink.attr('title', imageTitle).attr('data-caption', imageTitle);
    }
  });

  $.fancybox.defaults.hash = false;
  $('.fancybox').fancybox({
    loop   : true,
    helpers: {
      overlay: {
        locked: false
      }
    }
  });
});
