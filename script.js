// ===== KrishiSetu - Main Script =====

// === Navbar Scroll Effect ===
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// === Location Detection ===
function detectLocation() {
    const el = document.getElementById('locationText');
    if (!el) return;
    if (navigator.geolocation) {
        el.textContent = '⏳ Detecting...';
        navigator.geolocation.getCurrentPosition(
            (pos) => { el.textContent = '📍 Bengaluru, KA'; },
            () => { el.textContent = '📍 Bengaluru, KA'; }
        );
    } else {
        el.textContent = '📍 Bengaluru, KA';
    }
}

// === Toast Notifications ===
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
  `;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}

// === Mobile Menu ===
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) sidebar.classList.toggle('open');
}

// === Sidebar Navigation ===
function showSection(sectionId) {
    document.querySelectorAll('.dashboard-section').forEach(s => s.classList.add('hidden'));
    const section = document.getElementById(sectionId);
    if (section) section.classList.remove('hidden');
    document.querySelectorAll('.sidebar-nav a, .sidebar-nav button').forEach(a => a.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

// === Star Rating ===
function initStarRating() {
    document.querySelectorAll('.star-rating').forEach(container => {
        const stars = container.querySelectorAll('.star');
        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                stars.forEach((s, i) => s.classList.toggle('active', i <= index));
                showToast('Thank you for your feedback!', 'success');
            });
            star.addEventListener('mouseenter', () => {
                stars.forEach((s, i) => s.classList.toggle('active', i <= index));
            });
        });
        container.addEventListener('mouseleave', () => {
            const active = container.querySelectorAll('.star.active').length;
            stars.forEach((s, i) => s.classList.toggle('active', i < active));
        });
    });
}

// === Follow / Unfollow ===
function toggleFollow(btn) {
    const isFollowing = btn.classList.contains('btn-primary');
    btn.classList.toggle('btn-primary', !isFollowing);
    btn.classList.toggle('btn-secondary', isFollowing);
    btn.textContent = isFollowing ? t('follow') : t('unfollow');
    showToast(isFollowing ? 'Unfollowed!' : 'Following!', 'info');
}

// === Notification Bell ===
function toggleNotifications() {
    const panel = document.getElementById('notifPanel');
    if (panel) panel.classList.toggle('hidden');
}

// === Simulated SMS Notification ===
function sendSMSNotification(message) {
    showToast('📱 SMS: ' + message, 'info');
}

// === Push Notification ===
function sendPushNotification(title, body) {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, { body, icon: '🌾' });
    } else if ('Notification' in window) {
        Notification.requestPermission().then(p => {
            if (p === 'granted') new Notification(title, { body });
        });
    }
    showToast('🔔 ' + body, 'info');
}

// === Change Order/Txn Status ===
function changeStatus(el, newStatus) {
    const badge = el.closest('.order-item')?.querySelector('.card-badge') || el.previousElementSibling;
    if (badge) {
        badge.textContent = newStatus;
        badge.className = 'card-badge ' + (newStatus === 'Completed' ? 'badge-green' : newStatus === 'Rejected' ? 'badge-red' : 'badge-orange');
    }
    showToast('Status changed to: ' + newStatus, 'success');
    sendSMSNotification('Order status: ' + newStatus);
    sendPushNotification('KrishiSetu', 'Order status updated to ' + newStatus);
}

// === AI Agent Call Simulation ===
function aiAgentCall() {
    showToast('📞 AI Agent calling customer in Kannada...', 'info');
    setTimeout(() => {
        showToast('🤖 AI: "ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಆರ್ಡರ್ ಬಗ್ಗೆ ತಿಳಿಸಲು ಕರೆ ಮಾಡುತ್ತಿದ್ದೇನೆ..."', 'success');
    }, 2000);
}

// === Init on DOM Ready ===
document.addEventListener('DOMContentLoaded', () => {
    initStarRating();
    // Request push notification permission
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
});