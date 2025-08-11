document.addEventListener('DOMContentLoaded', () => {
  // Слайдер — клонирование первого элемента каждые 4 секунды
  const sliderLists = document.querySelector('.values-slider__list');
  if (sliderLists) {
    setInterval(() => {
      const firstItem = sliderLists.firstElementChild;
      if (!firstItem) return;

      const clone = firstItem.cloneNode(true);
      sliderLists.removeChild(firstItem);
      sliderLists.appendChild(clone);
    }, 4000);
  }

  // Видео-карточки — вставка iframe при клике
  const videoCards = document.querySelectorAll('.video-card');
  videoCards.forEach(card => {
    const playBtn = card.querySelector('.video-card__play');
    const container = card.querySelector('.video-card__container');

    if (playBtn && container) {
      playBtn.addEventListener('click', () => {
        const videoUrl = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';

        const iframe = document.createElement('iframe');
        iframe.setAttribute('src', videoUrl);
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allow', 'autoplay; encrypted-media');
        iframe.setAttribute('allowfullscreen', 'true');

        const preview = card.querySelector('.video-card__preview');
        if (preview) preview.style.display = 'none';

        container.appendChild(iframe);
        container.hidden = false;
      });
    }
  });

  // Кнопки прикрепления резюме и отправки заявки
  const attachBtn = document.getElementById('attachBtn');
  const resumeInput = document.getElementById('resumeInput');
  const submitBtn = document.getElementById('submitBtn');

  if (attachBtn && resumeInput && submitBtn) {
    attachBtn.addEventListener('click', () => {
      resumeInput.click();
    });

    resumeInput.addEventListener('change', function () {
      if (this.files.length > 0) {
        alert('Файл прикреплён: ' + this.files[0].name);
      }
    });

    submitBtn.addEventListener('click', (event) => {
      event.preventDefault();
      alert('Заявка успешно отправлена!');
    });
  } else {
    console.warn('Один или несколько элементов не найдены');
  }
});
