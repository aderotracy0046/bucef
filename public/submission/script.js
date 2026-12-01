document.addEventListener('DOMContentLoaded', () => {
  const photos = [
    {
      src: 'images/photo1.jpg',
      alt: 'Adero Tracy portrait photo 1',
    },
    {
      src: 'images/photo2.jpg',
      alt: 'Adero Tracy outdoor campus photo 2',
    },
  ];

  let currentIndex = 0;

  const photoElement = document.getElementById('profilePhoto');
  const counterElement = document.getElementById('photoCounter');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');

  function updatePhoto(newIndex) {
    currentIndex = (newIndex + photos.length) % photos.length;
    const selected = photos[currentIndex];

    photoElement.classList.add('is-fading');
    setTimeout(() => {
      photoElement.src = selected.src;
      photoElement.alt = selected.alt;
      counterElement.textContent = `Photo ${currentIndex + 1} of ${photos.length}`;
      photoElement.classList.remove('is-fading');
    }, 140);
  }

  function showNextImage() {
    updatePhoto(currentIndex + 1);
  }

  function showPreviousImage() {
    updatePhoto(currentIndex - 1);
  }

  // Click directly on the image to switch to the next photo
  photoElement.addEventListener('click', showNextImage);

  // Keyboard accessibility for the image
  photoElement.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      showNextImage();
    }
  });

  // Next and Previous buttons
  nextBtn.addEventListener('click', showNextImage);
  prevBtn.addEventListener('click', showPreviousImage);
});
