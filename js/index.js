//   index.js - Immutable Collectibles Website
//   By Madhuri Rudrakshawar (Student ID - 22231579) - HDSDEV_JAN23

//   Continuous Assessment 2 - Web Design and Client Side Scripting 
//   /*======== Immutable Collectible Website =========*/

//===================================================================================
// Navbar open/close code - 
const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
  bar.addEventListener('click', () => {
    nav.classList.add('active');
  })
}

if (close) {
  close.addEventListener('click', () => {
    nav.classList.remove('active');
  })
}



//=====================================================================================

//Swiper API related code
//Reference - https://swiperjs.com/swiper-api#navigation

  // init Swiper:
  const swiper = new Swiper('.swiper', {
    // configure Swiper to use modules
    modules: [Navigation, Pagination];
  
  }
const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'vertical',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});
