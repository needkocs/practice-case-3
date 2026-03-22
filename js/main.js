document.addEventListener('DOMContentLoaded', () => {
    new Slider();
});

class Slider {
    static selectors = {
        instance: '[data-js-slider]',
        image: '[data-js-sliderImage]',
        prevBtn: '[data-js-sliderBtnPrev]',
        nextBtn: '[data-js-sliderBtnNext]',
        currentCount: '[data-js-sliderCurrentCount]',
        totalCount: '[data-js-sliderTotalCount]',
    }

    constructor() {
        this.slider = document.querySelector(Slider.selectors.instance);
        this.images = this.slider.querySelectorAll(Slider.selectors.image);
        this.prevBtn = this.slider.querySelector(Slider.selectors.prevBtn);
        this.nextBtn = this.slider.querySelector(Slider.selectors.nextBtn);
        this.current = this.slider.querySelector(Slider.selectors.currentCount);
        this.total = this.slider.querySelector(Slider.selectors.totalCount);

        this.index = 0;

        this.init();
        this.bindEvents();
    }

    /**
     * Инициализация слайдера
     * */
    init() {
        this.total.textContent = this.images.length;
        this.showSlide(this.index);
    }

    /**
     * Привязка событий
     * */
    bindEvents() {
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        this.prevBtn.addEventListener('click', () => this.prevSlide());
    }

    /**
     * Отображение активного слайдера
     * */
    showSlide(i) {
        this.images.forEach(img => img.classList.remove('active'));
        this.images[i].classList.add('active');
        this.current.textContent = i + 1;
    }

    /**
     * Переключение на следующий слайд
     * */
    nextSlide() {
        this.index++;
        if (this.index >= this.images.length) {
            this.index = 0;
        }
        this.showSlide(this.index);
    }

    /**
     * Переключение на предыдущий слайд
     * */
    prevSlide() {
        this.index--;
        if (this.index < 0) {
            this.index = this.images.length - 1;
        }
        this.showSlide(this.index);
    }
}