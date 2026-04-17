(function () {
  'use strict';

  const timeEl = document.querySelector('[data-testid="test-user-time"]');
  const avatarEl = document.querySelector('[data-testid="test-user-avatar"]');
  const uploadInput = document.getElementById('avatar-upload');

  function updateTime() {
    if (!timeEl) return;
    const now = Date.now();
    timeEl.textContent = String(now);
    timeEl.setAttribute('datetime', new Date(now).toISOString());
  }

  updateTime();
  setInterval(updateTime, 1000);

  if (uploadInput && avatarEl) {
    uploadInput.addEventListener('change', function (event) {
      const file = event.target.files && event.target.files[0];
      if (!file || !file.type.startsWith('image/')) return;

      const objectUrl = URL.createObjectURL(file);
      const previousUrl = avatarEl.dataset.objectUrl;

      avatarEl.src = objectUrl;
      avatarEl.alt = 'User-uploaded avatar image: ' + file.name;
      avatarEl.dataset.objectUrl = objectUrl;

      if (previousUrl) {
        URL.revokeObjectURL(previousUrl);
      }
    });
  }
})();
