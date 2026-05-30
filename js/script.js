// Datos de fotos
const photos = [
  { src: 'img/primer_salida.jpg', caption: 'Nuestro primer paseo 🚗' },
  { src: 'img/unos_tacos.jpg', caption: 'Sonrisas que iluminan mi día ✨' },
  { src: 'img/balecitos.jpg', caption: 'Nuestras primeras salidas a discotequear 💃🕺' },
  { src: 'img/date_1.jpg', caption: 'Fugados de la casa de la mamatona 🏃🏃' },
{ src: 'img/sustos.jpg', caption: 'Por ti intente enfrentar mi miedo 🎡' },
{ src: 'img/gym_rats.jpg', caption: 'Cansaos pero felices después de tu rutina 🏋️' },
{ src: 'img/drinks.jpg', caption: 'Otro día más de party 🍸🍹🍺' }
,
{ src: 'img/otakus.jpg', caption: 'Ese día me llevaste a probar los mochis 🍡 ' },
{ src: 'img/visitando_suegros.jpg', caption: 'Llegamos a la casa de mis papás y ni estaban 👵👴' },
{ src: 'img/cumpleanios.jpg', caption: 'Celebrando tu cumpleaños y algo más 🎂🏖️' }
,
{ src: 'img/ayuda.jpg', caption: 'Unas personas random se acercaron a decirnos que nos podían tomar la foto 📸' },
{ src: 'img/sushi.jpg', caption: 'De las primeras veces que comiamos sushi juntos🍱' },
{ src: 'img/perrija.jpg', caption: 'La primer navidad de la niki 🐶🎄' },
{ src: 'img/visita_trabajo.jpg', caption: 'Viajaste para poder estar conmigo después del trabajo 🛩️' },
{ src: 'img/reencuentro.jpg', caption: 'Nuestra primer salida oficial después de separarnos 💞' },
{ src: 'img/playita.jpg', caption: 'Regresamos a donde somos felices 🏖️🌞' },



];
// Variables globales
let currentIndex = 0;
let currentSlide = 0;
const totalSlides = 5;

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  console.log('Iniciando álbum...');
  
  // Cargar galería
  loadGallery();
  
  // Inicializar onboarding
  setTimeout(function() {
    initOnboarding();
  }, 300);
});

function loadGallery() {
  const gallery = document.getElementById('gallery');
  if (!gallery) {
    console.error('No se encontró el gallery');
    return;
  }
  
  gallery.innerHTML = '';
  
  photos.forEach(function(photo, index) {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.innerHTML = '<img src="' + photo.src + '" alt="' + photo.caption + '">';
    item.addEventListener('click', function() {
      openLightbox(index);
    });
    gallery.appendChild(item);
  });
  
  console.log('Galería cargada con', photos.length, 'fotos');
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function updateLightbox() {
  const photo = photos[currentIndex];
  const img = document.getElementById('lightbox-image');
  const caption = document.getElementById('lightbox-caption');
  
  if (img && caption) {
    img.src = photo.src;
    caption.textContent = photo.caption;
  }
}

function showPrevPhoto() {
  currentIndex = (currentIndex - 1 + photos.length) % photos.length;
  updateLightbox();
}

function showNextPhoto() {
  currentIndex = (currentIndex + 1) % photos.length;
  updateLightbox();
}

// Onboarding
function initOnboarding() {
  const overlay = document.getElementById('onboardingOverlay');
  const skipBtn = document.getElementById('skipOnboarding');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const helpBtn = document.getElementById('helpButton');
  const dots = document.querySelectorAll('.dot');
  
  if (!overlay) {
    console.error('No se encontró el onboarding overlay');
    return;
  }
  
  // Verificar si ya lo vio
  try {
    if (localStorage.getItem('helloKittyOnboarding') === 'seen') {
      console.log('Usuario ya vio el onboarding');
      return;
    }
  } catch (e) {
    console.warn('LocalStorage no disponible');
  }
  
  // Mostrar onboarding
  console.log('Mostrando onboarding...');
  overlay.classList.add('active');
  showSlide(0);
  
  // Event listeners
  if (skipBtn) {
    skipBtn.addEventListener('click', closeOnboarding);
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide);
      }
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      if (currentSlide < totalSlides - 1) {
        currentSlide++;
        showSlide(currentSlide);
      } else {
        closeOnboarding();
      }
    });
  }
  
  // Dots
  dots.forEach(function(dot, index) {
    dot.addEventListener('click', function() {
      currentSlide = index;
      showSlide(currentSlide);
    });
  });
  
  // Help button
  if (helpBtn) {
    helpBtn.addEventListener('click', function() {
      currentSlide = 0;
      showSlide(0);
      overlay.classList.add('active');
    });
  }
  
  function showSlide(index) {
    const slides = document.querySelectorAll('.onboarding-slide');
    slides.forEach(function(slide, i) {
      slide.classList.remove('active');
      if (dots[i]) dots[i].classList.remove('active');
      if (i === index) {
        slide.classList.add('active');
        if (dots[i]) dots[i].classList.add('active');
      }
    });
    
    if (prevBtn) {
      prevBtn.style.visibility = index === 0 ? 'hidden' : 'visible';
    }
    
    if (nextBtn) {
      nextBtn.textContent = index === totalSlides - 1 ? '¡Comenzar! 💕' : 'Siguiente ✨';
    }
  }
  
  function closeOnboarding() {
    overlay.classList.remove('active');
    try {
      localStorage.setItem('helloKittyOnboarding', 'seen');
    } catch (e) {
      console.warn('No se pudo guardar en localStorage');
    }
  }
  
  // Teclado
  document.addEventListener('keydown', function(e) {
    if (!overlay.classList.contains('active')) return;
    
    if (e.key === 'ArrowRight' || e.key === 'Enter') {
      if (currentSlide < totalSlides - 1) {
        currentSlide++;
        showSlide(currentSlide);
      } else {
        closeOnboarding();
      }
    } else if (e.key === 'ArrowLeft' && currentSlide > 0) {
      currentSlide--;
      showSlide(currentSlide);
    } else if (e.key === 'Escape') {
      closeOnboarding();
    }
  });
}

// Lightbox event listeners
document.addEventListener('click', function(e) {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox || !lightbox.classList.contains('active')) return;
  
  if (e.target.classList.contains('lightbox-close')) {
    closeLightbox();
  }
  
  if (e.target.classList.contains('lightbox-nav', 'prev') || e.target.classList.contains('prev')) {
    showPrevPhoto();
  }
  
  if (e.target.classList.contains('lightbox-nav', 'next') || e.target.classList.contains('next')) {
    showNextPhoto();
  }
  
  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener('keydown', function(e) {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox || !lightbox.classList.contains('active')) return;
  
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPrevPhoto();
  if (e.key === 'ArrowRight') showNextPhoto();
});