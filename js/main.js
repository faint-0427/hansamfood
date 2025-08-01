const visual_list = new Swiper(".visual_list", {
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    pagination: {
        el: ".swiper-pagination",
        type: "fraction",
        clickable: true,
    },
    loop: true,
});

//system
const system_list = new Swiper(".system_list", {
    slidesPerView: 2, //한줄에 보이는 슬라이드 갯수
    spaceBetween: 30,//슬라이드 사이 간격
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        880: {
            slidesPerView: 2,
        },


        1280: {
            slidesPerView: 3,//1280이상 갔을 때 최대 보여지는 개수
        }
    }
});