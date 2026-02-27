$(document).ready(function() {
    const swiperInstances = {};

    function createProductCard(data) {
        const {
            id = Date.now(),
            sku = 'Артикул - 4607',
            title = 'Угловая бежевая кухня на заказ',
            price = '15 990 ₽',
            meterPrice = '30 000 ₽',
            images = [
                './img/foto.png',
                './img/fotocopy.png',
                './img/fotoсopy2.png'
            ],
            description = 'Описание товара',
            modifications = ['ПВХ', 'Эмаль', 'Пластик', 'Массив'],
            likeCount = 0
        } = data;

        const $card = $(`
            <div class="product-card" data-product-id="${id}">
                <div class="product-card__inner">
                    <div class="product-card__slider-wrapper">
                        <div class="swiper product-card__slider">
                            <div class="swiper-wrapper"></div>
                            <div class="swiper-pagination product-card__pagination"></div>
                        </div>
                        
                        <button class="product-card__slider-btn product-card__slider-btn--prev">
                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5.28152 9.53251C5.28074 9.39803 5.30652 9.26471 5.35737 9.1402C5.40823 9.01569 5.48316 8.90245 5.57787 8.80696L11.7093 2.67553C11.9017 2.48311 12.1627 2.375 12.4349 2.375C12.707 2.375 12.968 2.48311 13.1604 2.67553C13.3528 2.86796 13.4609 3.12895 13.4609 3.40109C13.4609 3.67322 13.3528 3.93421 13.1604 4.12664L7.74431 9.53251L13.1502 14.9384C13.3176 15.1339 13.4051 15.3853 13.3951 15.6425C13.3852 15.8997 13.2786 16.1437 13.0966 16.3257C12.9146 16.5077 12.6706 16.6143 12.4134 16.6242C12.1563 16.6342 11.9048 16.5467 11.7093 16.3793L5.57787 10.2478C5.38908 10.0575 5.28265 9.8006 5.28152 9.53251Z" fill="#464646" />
                            </svg>
                        </button>
                        <button class="product-card__slider-btn product-card__slider-btn--next">
                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M13.7185 9.53251C13.7193 9.39803 13.6935 9.26471 13.6426 9.1402C13.5918 9.01569 13.5168 8.90245 13.4221 8.80696L7.2907 2.67553C7.09827 2.48311 6.83728 2.375 6.56515 2.375C6.29301 2.375 6.03202 2.48311 5.8396 2.67553C5.64717 2.86796 5.53906 3.12895 5.53906 3.40109C5.53906 3.67322 5.64717 3.93421 5.8396 4.12664L11.2557 9.53251L5.84982 14.9384C5.6824 15.1339 5.59492 15.3853 5.60485 15.6425C5.61479 15.8997 5.72141 16.1437 5.9034 16.3257C6.0854 16.5077 6.32937 16.6143 6.58655 16.6242C6.84374 16.6342 7.09521 16.5467 7.2907 16.3793L13.4221 10.2478C13.6109 10.0575 13.7174 9.8006 13.7185 9.53251Z" fill="#464646" />
                            </svg>
                        </button>
                        
                        <button class="product-card__zoom" aria-label="Увеличить">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M16.2 8.1C16.2 8.33869 16.2948 8.56761 16.4636 8.7364C16.6324 8.90518 16.8613 9 17.1 9C17.3387 9 17.5676 8.90518 17.7364 8.7364C17.9052 8.56761 18 8.33869 18 8.1V0.9C18 0.661305 17.9052 0.432387 17.7364 0.263604C17.5676 0.0948211 17.3387 0 17.1 0H9.9C9.66131 0 9.43239 0.0948211 9.2636 0.263604C9.09482 0.432387 9 0.661305 9 0.9C9 1.13869 9.09482 1.36761 9.2636 1.5364C9.43239 1.70518 9.66131 1.8 9.9 1.8H16.2V8.1ZM1.8 9.9C1.8 9.6613 1.70518 9.43239 1.5364 9.2636C1.36761 9.09482 1.13869 9 0.9 9C0.661306 9 0.432386 9.09482 0.263603 9.2636C0.09482 9.43239 0 9.6613 0 9.9V17.1C0 17.3387 0.09482 17.5676 0.263603 17.7364C0.432386 17.9052 0.661306 18 0.9 18H8.1C8.3387 18 8.56761 17.9052 8.7364 17.7364C8.90518 17.5676 9 17.3387 9 17.1C9 16.8613 8.90518 16.6324 8.7364 16.4636C8.56761 16.2948 8.3387 16.2 8.1 16.2H1.8V9.9Z" fill="#464646" />
                            </svg>
                        </button>
                        
                        <div class="product-card__description-wrapper">
                            <div class="product-card__description">${description}</div>
                        </div>
                    </div>

                    <div class="product-card__content">
                        <div class="product-card__sku">${sku}</div>
                        <div class="product-card__title">${title}</div>
                        
                        <div class="product-card__modifications">
                            <div class="product-card__modifications-title">Варианты материалов</div>
                            <div class="product-card__modifications-list"></div>
                        </div>
                        
                        <div class="product-card__price-block">
                            <div class="price-block">
                                <div class="price-block__left">
                                    <p class="price-block__text">Цена от</p>
                                    <div class="product-card__price">${price}</div>
                                    <p class="price-block__text">Погонный метр от - <strong>${meterPrice}</strong></p>
                                </div>
                                <div class="price-block__right">
                                    <button class="product-card__buy-btn">Купить</button>
                                </div>
                            </div>
                            <div class="product-card__actions">
                                <div class="product-card__like-wrapper">
                                    <button class="product-card__like" data-product-id="${id}" aria-label="Добавить в избранное">
                                        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M17.9411 5.10261C17.0869 4.17623 15.9149 3.66602 14.6407 3.66602C13.6883 3.66602 12.816 3.96714 12.0481 4.56095C11.6606 4.86065 11.3095 5.22739 11 5.65536C10.6906 5.22749 10.3394 4.86065 9.95177 4.56095C9.18397 3.96714 8.31172 3.66602 7.35927 3.66602C6.08506 3.66602 4.91295 4.17623 4.05882 5.10261C3.2149 6.01817 2.75 7.26898 2.75 8.62475C2.75 10.0202 3.27004 11.2976 4.3865 12.6448C5.38526 13.8499 6.82073 15.0732 8.48304 16.4898C9.05068 16.9736 9.69408 17.5219 10.3621 18.106C10.5387 18.2606 10.7653 18.3458 11 18.3457C11.2348 18.3457 11.4614 18.2606 11.6376 18.1063C12.3057 17.522 12.9494 16.9735 13.5173 16.4894C15.1794 15.0731 16.6148 13.8499 17.6136 12.6446C18.7301 11.2976 19.25 10.0202 19.25 8.62462C19.25 7.26898 18.7851 6.01817 17.9411 5.10261Z" fill="#A1A5AD" />
                                        </svg>
                                    </button>
                                    <span class="product-card__like-count">${likeCount}</span>
                                </div>
                                <a href="/calc" target="_blank" class="product-card__calc-link">
                                    Рассчитать стоимость 
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M8.66595 5.97946C8.66644 6.06441 8.65016 6.14861 8.61804 6.22724C8.58592 6.30588 8.5386 6.3774 8.47878 6.43771L4.6063 10.3102C4.48476 10.4317 4.31993 10.5 4.14805 10.5C3.97618 10.5 3.81134 10.4317 3.68981 10.3102C3.56828 10.1887 3.5 10.0238 3.5 9.85195C3.5 9.68007 3.56828 9.51524 3.68981 9.3937L7.1105 5.97946L3.69627 2.56523C3.59053 2.44176 3.53528 2.28294 3.54155 2.1205C3.54783 1.95807 3.61516 1.80398 3.73011 1.68904C3.84505 1.57409 3.99914 1.50676 4.16157 1.50048C4.32401 1.49421 4.48283 1.54946 4.6063 1.65519L8.47878 5.52768C8.59801 5.64789 8.66524 5.81015 8.66595 5.97946Z" fill="#656565" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `);

        const $swiperWrapper = $card.find('.swiper-wrapper');
        images.forEach(src => {
            $swiperWrapper.append(`
                <div class="swiper-slide">
                    <img src="${src}" alt="Товар">
                </div>
            `);
        });

        const $modificationsList = $card.find('.product-card__modifications-list');
        modifications.forEach((mod, index) => {
            const activeClass = index === 0 ? 'product-card__modification--active' : '';
            $modificationsList.append(`
                <button class="product-card__modification ${activeClass}" data-mod="${mod.toLowerCase()}">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="18" height="18" rx="9" fill="#F6F6F6"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M14.0578 5.10825C14.1809 5.23149 14.25 5.39856 14.25 5.57275C14.25 5.74694 14.1809 5.914 14.0578 6.03725L7.70378 12.3913C7.58053 12.5143 7.41346 12.5835 7.23928 12.5835C7.06509 12.5835 6.89802 12.5143 6.77478 12.3913L3.92642 9.54292C3.81031 9.41831 3.7471 9.25351 3.7501 9.08321C3.75311 8.91293 3.82209 8.75045 3.94253 8.63002C4.06296 8.50959 4.22544 8.44061 4.39572 8.4376C4.56601 8.43459 4.73081 8.49781 4.85542 8.61392L7.23928 10.9978L13.1288 5.10825C13.252 4.98516 13.4191 4.91602 13.5933 4.91602C13.7674 4.91602 13.9346 4.98516 14.0578 5.10825Z" fill="#32312F"/>
                    </svg>
                    ${mod}
                </button>
            `);
        });

        return $card;
    }

    const productsData = [
        {
            id: '1',
            sku: 'Артикул - 4607',
            title: 'Угловая бежевая кухня на заказ с матовыми фасадами в современном стиле «Нарцисс»',
            price: '15 990 ₽',
            meterPrice: '30 000 ₽',
            images: [
                './img/foto.png',
                './img/fotocopy.png',
                './img/fotoсopy2.png'
            ],
            description: 'Описание товара',
            modifications: ['ПВХ', 'Эмаль', 'Пластик', 'Массив'],
            likeCount: 0
        },
        {
            id: '2',
            sku: 'Артикул - 4607',
            title: 'Угловая бежевая кухня на заказ с матовыми фасадами в современном стиле «Нарцисс»',
            price: '15 990 ₽',
            meterPrice: '30 000 ₽',
            images: [
                './img/foto.png',
                './img/fotocopy.png',
                './img/fotoсopy2.png'
            ],
            description: 'Описание товара',
            modifications: ['ПВХ', 'Эмаль', 'Пластик', 'Массив'],
            likeCount: 0
        },
        {
            id: '3',
            sku: 'Артикул - 4607',
            title: 'Угловая бежевая кухня на заказ с матовыми фасадами в современном стиле «Нарцисс»',
            price: '15 990 ₽',
            meterPrice: '30 000 ₽',
            images: [
                './img/foto.png',
                './img/fotocopy.png',
                './img/fotoсopy2.png'
            ],
            description: 'Описание товара',
            modifications: ['ПВХ', 'Эмаль', 'Пластик', 'Массив'],
            likeCount: 0
        },
        {
            id: '4',
            sku: 'Артикул - 4607',
            title: 'Угловая бежевая кухня на заказ с матовыми фасадами в современном стиле «Нарцисс»',
            price: '15 990 ₽',
            meterPrice: '30 000 ₽',
            images: [
                './img/foto.png',
                './img/fotocopy.png',
                './img/fotoсopy2.png'
            ],
            description: 'Описание товара',
            modifications: ['ПВХ', 'Эмаль', 'Пластик', 'Массив'],
            likeCount: 0
        },
        {
            id: '5',
            sku: 'Артикул - 4607',
            title: 'Угловая бежевая кухня на заказ с матовыми фасадами в современном стиле «Нарцисс»',
            price: '15 990 ₽',
            meterPrice: '30 000 ₽',
            images: [
                './img/foto.png',
                './img/fotocopy.png',
                './img/fotoсopy2.png'
            ],
            description: 'Описание товара',
            modifications: ['ПВХ', 'Эмаль', 'Пластик', 'Массив'],
            likeCount: 0
        },
        {
            id: '6',
            sku: 'Артикул - 4607',
            title: 'Угловая бежевая кухня на заказ с матовыми фасадами в современном стиле «Нарцисс»',
            price: '15 990 ₽',
            meterPrice: '30 000 ₽',
            images: [
                './img/foto.png',
                './img/fotocopy.png',
                './img/fotoсopy2.png'
            ],
            description: 'Описание товара',
            modifications: ['ПВХ', 'Эмаль', 'Пластик', 'Массив'],
            likeCount: 0
        },
        {
            id: '7',
            sku: 'Артикул - 4607',
            title: 'Угловая бежевая кухня на заказ с матовыми фасадами в современном стиле «Нарцисс»',
            price: '15 990 ₽',
            meterPrice: '30 000 ₽',
            images: [
                './img/foto.png',
                './img/fotocopy.png',
                './img/fotoсopy2.png'
            ],
            description: 'Описание товара',
            modifications: ['ПВХ', 'Эмаль', 'Пластик', 'Массив'],
            likeCount: 0
        },
        {
            id: '8',
            sku: 'Артикул - 4607',
            title: 'Угловая бежевая кухня на заказ с матовыми фасадами в современном стиле «Нарцисс»',
            price: '15 990 ₽',
            meterPrice: '30 000 ₽',
            images: [
                './img/foto.png',
                './img/fotocopy.png',
                './img/fotoсopy2.png'
            ],
            description: 'Описание товара',
            modifications: ['ПВХ', 'Эмаль', 'Пластик', 'Массив'],
            likeCount: 0
        },
        {
            id: '9',
            sku: 'Артикул - 4607',
            title: 'Угловая бежевая кухня на заказ с матовыми фасадами в современном стиле «Нарцисс»',
            price: '15 990 ₽',
            meterPrice: '30 000 ₽',
            images: [
                './img/foto.png',
                './img/fotocopy.png',
                './img/fotoсopy2.png'
            ],
            description: 'Описание товара',
            modifications: ['ПВХ', 'Эмаль', 'Пластик', 'Массив'],
            likeCount: 0
        },
        {
            id: '10',
            sku: 'Артикул - 4607',
            title: 'Угловая бежевая кухня на заказ с матовыми фасадами в современном стиле «Нарцисс»',
            price: '15 990 ₽',
            meterPrice: '30 000 ₽',
            images: [
                './img/foto.png',
                './img/fotocopy.png',
                './img/fotoсopy2.png'
            ],
            description: 'Описание товара',
            modifications: ['ПВХ', 'Эмаль', 'Пластик', 'Массив'],
            likeCount: 0
        }
    ];

    productsData.forEach(productData => {
        const $card = createProductCard(productData);
        $('.cards-list').append($card);
    });

    function wrapImagesForFancybox() {
        $('.product-card').each(function() {
            const $card = $(this);
            const productId = $card.data('product-id');
            $card.find('.product-card__slider .swiper-slide img').each(function() {
                const $img = $(this);
                const imgSrc = $img.attr('src');
                if (!$img.parent().is('a')) {
                    $img.wrap('<a href="' + imgSrc + '" data-fancybox="gallery-' + productId + '"></a>');
                }
            });
        });
    }

    wrapImagesForFancybox();

    $('.product-card').each(function() {
        const $card = $(this);
        const $sliderContainer = $card.find('.product-card__slider');
        const $prevBtn = $card.find('.product-card__slider-btn--prev');
        const $nextBtn = $card.find('.product-card__slider-btn--next');
        const $pagination = $card.find('.product-card__pagination');
        const productId = $card.data('product-id');
        
        const $slides = $sliderContainer.find('.swiper-slide');
        
        if ($slides.length > 1) {
            const swiper = new Swiper($sliderContainer[0], {
                loop: true,
                slidesPerView: 1,
                spaceBetween: 0,
                speed: 400,
                pagination: {
                    el: $pagination[0],
                    clickable: true,
                },
                navigation: {
                    prevEl: $prevBtn[0],
                    nextEl: $nextBtn[0],
                },
                autoplay: window.matchMedia('(max-width: 768px)').matches ? {
                    delay: 3000,
                    disableOnInteraction: false,
                } : false,
            });
            swiperInstances[productId] = swiper;
        } else {
            $pagination.hide();
            $prevBtn.hide();
            $nextBtn.hide();
        }
    });

    $('.product-card__zoom').on('click', function(e) {
        e.preventDefault();
        e.stopPropagation();

        const $card = $(this).closest('.product-card');
        const productId = $card.data('product-id');
        const swiper = swiperInstances[productId];
        
        const $fancyboxLinks = $card.find('[data-fancybox="gallery-' + productId + '"]');
        
        if ($fancyboxLinks.length > 0) {
            let startIndex = 0;
            
            if (swiper) {
                const $activeSlide = $card.find('.swiper-slide-active');
                const $activeLink = $activeSlide.find('[data-fancybox]');
                
                $fancyboxLinks.each(function(index) {
                    if ($(this).is($activeLink)) {
                        startIndex = index;
                        return false;
                    }
                });
            }
            
            $.fancybox.open($fancyboxLinks, {
                index: startIndex,
                loop: true,
                buttons: [
                    'zoom',
                    'slideShow',
                    'fullScreen',
                    'thumbs',
                    'close'
                ],
                animationEffect: 'fade',
                transitionEffect: 'slide',
                infobar: true,
                toolbar: true,
                smallBtn: false,
                
                beforeChange: function(instance, current) {
                    const newIndex = current.index;
                    
                    if (swiper) {
                        swiper.slideToLoop(newIndex, 300);
                    }
                }
            });
        }
    });

    function loadLikesFromStorage() {
        const likes = JSON.parse(localStorage.getItem('productLikes')) || {};
        
        $('.product-card').each(function() {
            const $card = $(this);
            const productId = $card.data('product-id');
            const $likeBtn = $card.find('.product-card__like');
            const $likeCount = $card.find('.product-card__like-count');
            
            if (productId && likes[productId]) {
                $likeBtn.addClass('active-like');
                $likeCount.text(likes[productId].count);
            }
        });
    }

    loadLikesFromStorage();

    function handleLike($clickedElement) {
        const $card = $clickedElement.closest('.product-card');
        const $likeBtn = $card.find('.product-card__like');
        const $likeCount = $card.find('.product-card__like-count');
        const productId = $card.data('product-id');
        
        if (!productId) return;
        
        let currentCount = parseInt($likeCount.text()) || 0;
        let likes = JSON.parse(localStorage.getItem('productLikes')) || {};
        
        $likeBtn.toggleClass('active-like');
        
        if ($likeBtn.hasClass('active-like')) {
            currentCount++;
            likes[productId] = { liked: true, count: currentCount };
        } else {
            currentCount--;
            if (currentCount < 0) currentCount = 0;
            
            if (likes[productId]) {
                likes[productId] = { liked: false, count: currentCount };
            }
            
            if (currentCount === 0) {
                delete likes[productId];
            }
        }
        
        $likeCount.text(currentCount);
        localStorage.setItem('productLikes', JSON.stringify(likes));
    }

    $('.product-card__like').on('click', function(e) {
        e.stopPropagation();
        e.preventDefault();
        handleLike($(this));
    });

    $('.product-card__like-wrapper').on('click', function(e) {
        e.stopPropagation();
        e.preventDefault();
        handleLike($(this));
    });

    $('.product-card__modification').on('click', function(e) {
        e.stopPropagation();
        const $mod = $(this);
        const $card = $mod.closest('.product-card');
        $card.find('.product-card__modification').removeClass('product-card__modification--active');
        $mod.addClass('product-card__modification--active');
    });

    $('.product-card').on('click', function(e) {
        const ignoreSelectors = [
            '.product-card__slider-btn',
            '.product-card__zoom',
            '.product-card__like-wrapper',
            '.product-card__like',
            '.product-card__like *',
            '.product-card__buy-btn',
            '.product-card__calc-link',
            '.product-card__modification',
            '.swiper-pagination-bullet',
            '[data-fancybox]',
            'a'
        ];

        let shouldIgnore = false;
        for (let selector of ignoreSelectors) {
            if ($(e.target).closest(selector).length > 0) {
                shouldIgnore = true;
                break;
            }
        }

        if (!shouldIgnore) {
            window.open('/card', '_blank');
        }
    });

    $('.product-card__slider .swiper-slide img').on('click', function(e) {
        e.stopPropagation();
    });
});