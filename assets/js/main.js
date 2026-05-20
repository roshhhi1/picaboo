let searchForm = document.querySelector('.search-form');

document.querySelector('#search-btn').onclick = () => {
  searchForm.classList.toggle('active');
  shopCart.classList.remove('active');
  login.classList.remove('active');
  menu.classList.remove('active');
}


let shopCart = document.querySelector('.shopping-cart');

document.querySelector('#cart-btn').onclick = () => {
  shopCart.classList.toggle('active');
  searchForm.classList.remove('active');
  login.classList.remove('active');
  menu.classList.remove('active');
}

let checkout = document.querySelector('.login-form');

document.querySelector('#checkbtn').onclick = () => {
  login.classList.toggle('active');
  searchForm.classList.remove('active');
  shopCart.classList.remove('active');
  menu.classList.remove('active');
}


let login = document.querySelector('.login-form');

document.querySelector('#login-btn').onclick = () => {
  login.classList.toggle('active');
  searchForm.classList.remove('active');
  shopCart.classList.remove('active');
  menu.classList.remove('active');
}



let menu = document.querySelector('.navbar');

document.querySelector('#menu-btn').onclick = () => {
  menu.classList.toggle('active');
  searchForm.classList.remove('active');
  shopCart.classList.remove('active');
  login.classList.remove('active');
}

window.onscroll = () => {
  searchForm.classList.remove('active');
  shopCart.classList.remove('active');
  login.classList.remove('active');
  menu.classList.remove('active');
}

var swiper = new Swiper(".prod-slider", {
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 7500,
    disableOnInterantion: true,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1020: {
      slidesPerView: 3,
    },
  },
});

var swiper = new Swiper(".review-slider", {
  loop: true,
  spaceBetween: 15,
  autoplay: {
    delay: 5000,
    disableOnInterantion: true,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1020: {
      slidesPerView: 3,
    },
  },
});

var swiper = new Swiper(".reco-img", {
  loop: false,
  spaceBetween: 15,
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    0: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1000: {
      slidesPerView: 4,
    },
    1300: {
      slidesPerView: 5,
    },
    1400: {
      slidesPerView: 6,
    },
  },
});
