//scroll
const navLinks = document.querySelectorAll('#nav a[href^="#"]');

navLinks.forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault();

    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const headerHeight = document.querySelector('#header').offsetHeight;
      const targetPosition = targetSection.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  });
});

//count
const counters = document.querySelectorAll('.counter');
let started = false;

function startCount() {
  counters.forEach(function (counter) {
    let target = Number(counter.dataset.target);
    let count = 0;
    let speed = target / 100;

    let timer = setInterval(function () {
      count += speed;

      if (count > target) {
        counter.innerText = target;
        clearInterval(timer);
      } else {
        counter.innerText = Math.ceil(count);
      }
    }, 20);
  });
}

window.addEventListener('scroll', function () {
  let section = document.querySelector('.counter-section');
  let position = section.getBoundingClientRect().top;
  let screenHeight = window.innerHeight;

  if (position < screenHeight && started === false) {
    started = true;
    startCount();
  }
});

//photo

const galleryImages = document.querySelectorAll('.gallery-click');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCount = document.getElementById('lightboxCount');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentImageIndex = 0;

function showImage(index) {
  currentImageIndex = index;

  lightboxImg.src = galleryImages[currentImageIndex].src;
  lightboxImg.alt = galleryImages[currentImageIndex].alt;

  lightboxCount.innerText = `${currentImageIndex + 1} / ${
    galleryImages.length
  }`;
}

galleryImages.forEach(function (image, index) {
  image.addEventListener('click', function () {
    lightbox.classList.add('active');
    showImage(index);
  });
});

lightboxClose.addEventListener('click', function () {
  lightbox.classList.remove('active');
});

lightboxNext.addEventListener('click', function () {
  currentImageIndex++;

  if (currentImageIndex >= galleryImages.length) {
    currentImageIndex = 0;
  }

  showImage(currentImageIndex);
});

lightboxPrev.addEventListener('click', function () {
  currentImageIndex--;

  if (currentImageIndex < 0) {
    currentImageIndex = galleryImages.length - 1;
  }

  showImage(currentImageIndex);
});

lightbox.addEventListener('click', function (event) {
  if (event.target === lightbox) {
    lightbox.classList.remove('active');
  }
});

//form

const contactForm = document.getElementById('contactForm');
const formGroups = document.querySelectorAll('.form-group');
const recaptchaArea = document.querySelector('.recaptcha-area');
const recaptchaCheck = document.getElementById('recaptchaCheck');
const errorBox = document.getElementById('errorBox');
const successBox = document.getElementById('successBox');

let recaptchaChecked = false;

recaptchaCheck.addEventListener('click', function () {
  recaptchaChecked = !recaptchaChecked;
  recaptchaCheck.classList.toggle('checked');

  if (recaptchaChecked) {
    recaptchaArea.classList.remove('invalid');
  }
});

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  let hasError = false;

  formGroups.forEach(function (group) {
    const field = group.querySelector('input, textarea');

    if (field.value.trim() === '') {
      group.classList.add('invalid');
      hasError = true;
    } else {
      group.classList.remove('invalid');
    }
  });

  if (recaptchaChecked === false) {
    recaptchaArea.classList.add('invalid');
    hasError = true;
  } else {
    recaptchaArea.classList.remove('invalid');
  }

  if (hasError) {
    errorBox.classList.add('show');
    successBox.classList.remove('show');
    return;
  }

  errorBox.classList.remove('show');
  successBox.classList.add('show');

  contactForm.reset();
  recaptchaCheck.classList.remove('checked');
  recaptchaChecked = false;
});

//footer
const socialButtons = document.querySelectorAll('.social-row button');

socialButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const link = button.getAttribute('data-link');
    window.open(link, '_blank');
  });
});

//bubble
const floatingContact = document.getElementById('floatingContact');
const floatIcons = document.getElementById('floatIcons');
const chatBtn = document.getElementById('chatBtn');
const chatIcon = document.getElementById('chatIcon');

let isOpen = true;

chatBtn.addEventListener('click', function () {
  if (isOpen === true) {
    floatIcons.style.display = 'none';
    chatIcon.className = 'fa-solid fa-comment';
    isOpen = false;
  } else {
    floatIcons.style.display = 'flex';
    chatIcon.className = 'fa-solid fa-xmark';
    isOpen = true;
  }
});
