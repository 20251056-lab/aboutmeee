document.addEventListener('DOMContentLoaded', () => {

    // 1. 處理「點讚」按鈕
    const likeButtons = document.querySelectorAll('.like-btn');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.style.backgroundColor === 'rgb(255, 111, 145)') {
                this.style.backgroundColor = '';
                this.textContent = '❤️ 點讚';
            } else {
                this.style.backgroundColor = '#ff6f91';
                this.textContent = '🎉 已按讚！';
                this.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            }
        });
    });

    // 2. 處理聯絡表單的送出
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            formMessage.textContent = `謝謝你，${name}！你的訊息已經送出囉～ (我如果沒睡著的話會盡快回覆你 😴)`;
            formMessage.style.color = '#4caf50';
            contactForm.reset();
            setTimeout(() => {
                formMessage.textContent = '';
            }, 5000);
        });
    }
});

// 3. 處理圖片幻燈片 (支援多個獨立的 slider)
// 紀錄每個 slider 目前顯示到第幾張圖
const slideIndices = {
    'game-slider': 0,
    'food-slider': 0
};

function moveSlide(sliderId, direction) {
    const slider = document.getElementById(sliderId);
    if (!slider) return;

    const slides = slider.querySelectorAll('.slide');
    if (slides.length === 0) return;

    // 隱藏目前的圖片
    slides[slideIndices[sliderId]].classList.remove('active');

    // 計算下一張圖片的 index
    slideIndices[sliderId] = (slideIndices[sliderId] + direction + slides.length) % slides.length;

    // 顯示新的圖片
    slides[slideIndices[sliderId]].classList.add('active');
}