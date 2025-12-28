// --- 1. 深色模式切換功能 ---
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// 初始化檢查先前存過的模式
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);

themeToggle.addEventListener('click', () => {
    let targetTheme = 'light';
    if (htmlElement.getAttribute('data-theme') === 'light') {
        targetTheme = 'dark';
    } else {
        targetTheme = 'light';
    }
    htmlElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);
});


// --- 2. 圖片彈窗功能 (專屬梗圖預覽) ---
const modal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
const closeBtn = document.querySelector('.modal-close');
const previewBtns = document.querySelectorAll('.preview-btn');

// 當按下任何標註為 preview-btn 的按鈕
previewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const src = btn.getAttribute('data-img');
        modal.style.display = 'flex';
        modalImg.src = src;
    });
});

// 按下關閉 X
if(closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

// 點擊彈窗外面區域自動關閉
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});