// ===== GUEST NAME FROM URL =====
document.addEventListener('DOMContentLoaded', function () {
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('to');
    if (guestName) {
        document.getElementById('guestName').textContent = guestName;
        const rsvpNameInput = document.getElementById('rsvpName');
        if (rsvpNameInput) {
            rsvpNameInput.value = guestName;
        }
    }

    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 50
    });
});

// ===== OPEN INVITATION =====
document.getElementById('btnOpen').addEventListener('click', function () {
    var cover = document.getElementById('cover');
    var mainContent = document.getElementById('mainContent');
    var bottomNav = document.getElementById('bottomNav');
    var bgMusic = document.getElementById('bgMusic');

    cover.classList.add('closing');

    setTimeout(function () {
        mainContent.classList.remove('hidden');
        bottomNav.classList.remove('hidden');

        if (bgMusic && bgMusic.src) {
            bgMusic.play().catch(function () {});
        }

        AOS.refresh();
    }, 1000);

    setTimeout(function () {
        cover.style.display = 'none';
    }, 2200);
});

// ===== COUNTDOWN TIMER =====
var weddingDate = new Date('2026-02-18T02:39:00+07:00').getTime();

function updateCountdown() {
    var now = new Date().getTime();
    var distance = weddingDate - now;

    if (distance < 0) {
        document.getElementById('cdDays').textContent = '0';
        document.getElementById('cdHours').textContent = '0';
        document.getElementById('cdMinutes').textContent = '0';
        document.getElementById('cdSeconds').textContent = '0';
        return;
    }

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('cdDays').textContent = days;
    document.getElementById('cdHours').textContent = hours;
    document.getElementById('cdMinutes').textContent = minutes;
    document.getElementById('cdSeconds').textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ===== BOTTOM NAVIGATION =====
var navItems = document.querySelectorAll('.nav-item[data-section]');

navItems.forEach(function (item) {
    item.addEventListener('click', function (e) {
        e.preventDefault();
        var sectionId = this.getAttribute('data-section');
        var section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }

        navItems.forEach(function (nav) { nav.classList.remove('active'); });
        this.classList.add('active');
    });
});

// Highlight active nav on scroll
window.addEventListener('scroll', function () {
    var sections = ['home', 'couple', 'gallery', 'event', 'rsvp', 'gift'];
    var scrollPos = window.scrollY + 200;

    sections.forEach(function (id) {
        var section = document.getElementById(id);
        if (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
                navItems.forEach(function (nav) {
                    nav.classList.remove('active');
                    if (nav.getAttribute('data-section') === id) {
                        nav.classList.add('active');
                    }
                });
            }
        }
    });
});

// ===== MUSIC TOGGLE =====
var musicToggle = document.getElementById('musicToggle');
var bgMusic = document.getElementById('bgMusic');
var musicPlaying = false;

musicToggle.addEventListener('click', function (e) {
    e.preventDefault();
    if (musicPlaying) {
        bgMusic.pause();
        musicPlaying = false;
        this.querySelector('i').style.color = '#888';
    } else {
        bgMusic.play().catch(function () {});
        musicPlaying = true;
        this.querySelector('i').style.color = '#E8A317';
    }
});

// ===== COPY TO CLIPBOARD =====
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () {
            showToast('Nomor rekening berhasil disalin!');
        });
    } else {
        var textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Nomor rekening berhasil disalin!');
    }
}

function showToast(message) {
    var toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(function () {
        toast.classList.remove('show');
    }, 2500);
}

// ===== RSVP FORM =====
var rsvpMessages = [];

document.getElementById('rsvpForm').addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('rsvpName').value.trim();
    var message = document.getElementById('rsvpMessage').value.trim();
    var attendance = document.getElementById('rsvpAttendance').value;
    var companion = document.getElementById('rsvpCompanion').value.trim();
    var menu = document.getElementById('rsvpMenu').value;

    if (!name) {
        showToast('Silakan isi nama Anda');
        return;
    }

    var statusMap = {
        'hadir': 'Hadir',
        'tidak': 'Tidak Hadir',
        'ragu': 'Masih Ragu'
    };

    var msgItem = {
        name: name,
        message: message || 'Selamat menempuh hidup baru!',
        status: statusMap[attendance] || 'Belum konfirmasi',
        companion: companion,
        menu: menu
    };

    rsvpMessages.unshift(msgItem);
    renderMessages();

    var totalEl = document.getElementById('totalUcapan');
    totalEl.textContent = parseInt(totalEl.textContent) + 1;

    document.getElementById('rsvpMessage').value = '';
    document.getElementById('rsvpAttendance').value = '';
    document.getElementById('rsvpCompanion').value = '';
    document.getElementById('rsvpMenu').value = '';

    showToast('Terima kasih atas ucapannya!');
});

function renderMessages() {
    var container = document.getElementById('rsvpMessages');
    container.innerHTML = '';

    rsvpMessages.forEach(function (msg) {
        var div = document.createElement('div');
        div.className = 'rsvp-message-item';
        div.innerHTML =
            '<p class="msg-name">' + escapeHtml(msg.name) + '</p>' +
            '<p class="msg-text">' + escapeHtml(msg.message) + '</p>' +
            '<p class="msg-status">' + escapeHtml(msg.status) + (msg.companion ? ' | Bersama: ' + escapeHtml(msg.companion) : '') + '</p>';
        container.appendChild(div);
    });
}

function escapeHtml(text) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}
