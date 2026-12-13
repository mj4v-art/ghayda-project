// كل الشاشات: البداية، 3 مراحل، النهاية
const screens = document.querySelectorAll('.screen');
const names = ['START', 'LEVEL 1', 'LEVEL 2', 'LEVEL 3', 'COMPLETE'];

const fill = document.getElementById('fill');
const lv = document.getElementById('lv');
const xp = document.getElementById('xp');
const nav = document.getElementById('nav');

let current = 0; // الشاشة الحالية

// تعرض الشاشة رقم n
function go(n) {
    current = Math.max(0, Math.min(n, screens.length - 1));

    // نظهر الشاشة الحالية ونخفي الباقي
    screens.forEach(function (screen, i) {
        screen.classList.toggle('on', i === current);
    });

    // شريط التقدم والنص والنقاط
    fill.style.width = (current / (screens.length - 1) * 100) + '%';
    lv.textContent = names[current];
    xp.textContent = (current === 4 ? 15 : Math.max(0, current - 1) * 5) + ' XP';

    // أزرار Back/Next تظهر في المراحل 1 إلى 3 فقط
    nav.style.display = (current >= 1 && current <= 3) ? 'flex' : 'none';

    // نعيد تشغيل حركة مؤشرات المهارات
    screens[current].querySelectorAll('.sk i').forEach(function (bar) {
        bar.style.width = '0';
        setTimeout(function () { bar.style.width = bar.dataset.w + '%'; }, 60);
    });

    window.scrollTo(0, 0);
}

// الأزرار
document.getElementById('startBtn').addEventListener('click', function () { go(1); });
document.getElementById('againBtn').addEventListener('click', function () { go(0); });
document.getElementById('backBtn').addEventListener('click', function () { go(current - 1); });
document.getElementById('nextBtn').addEventListener('click', function () { go(current + 1); });

go(0); // نبدأ من شاشة البداية