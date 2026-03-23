// DOM이 로드된 후 실행
document.addEventListener('DOMContentLoaded', function() {
    
    // 부드러운 스크롤 기능
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // 추천하기 버튼 클릭 이벤트
    const recommendBtn = document.querySelector('.btn-primary');
    if (recommendBtn) {
        recommendBtn.addEventListener('click', function() {
            showNotification('K-Bunsik을 친구에게 추천했습니다! 🎉');
        });
    }
    
    // 메뉴 보기 버튼 클릭 이벤트
    const menuBtn = document.querySelector('.btn-secondary');
    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            const menuSection = document.getElementById('menu');
            if (menuSection) {
                menuSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // 메뉴 아이템 클릭 이벤트
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const menuName = this.querySelector('.menu-item-name').textContent;
            showNotification(`${menuName}를 선택했습니다! 주문하시겠어요? 🛒`);
        });
    });
    
    // 스크롤 시 헤더 그림자 효과
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 0) {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
    
    // 차트 애니메이션
    animateChart();
});

// 알림 표시 함수
function showNotification(message) {
    // 기존 알림이 있다면 제거
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // 새 알림 생성
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff4757;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: bold;
        animation: slideIn 0.3s ease;
    `;
    
    // 애니메이션 스타일 추가
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // 3초 후 알림 제거
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// 차트 애니메이션 함수
function animateChart() {
    const chartBars = document.querySelectorAll('.chart > div[style*="background: #ff4757"]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const originalHeight = bar.style.height;
                
                // 애니메이션을 위해 높이를 0으로 설정
                bar.style.height = '0';
                bar.style.transition = 'height 1s ease-out';
                
                // 잠시 후 원래 높이로 복원
                setTimeout(() => {
                    bar.style.height = originalHeight;
                }, 100);
                
                observer.unobserve(bar);
            }
        });
    });
    
    chartBars.forEach(bar => {
        observer.observe(bar);
    });
}

// 메뉴 필터링 기능 (추가 기능)
function filterMenu(category) {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        if (category === 'all') {
            item.style.display = 'block';
        } else {
            const menuName = item.querySelector('.menu-item-name').textContent.toLowerCase();
            if (menuName.includes(category.toLowerCase())) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        }
    });
}

// 다크 모드 전환 기능 (추가 기능)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

// 페이지 로드 시 다크 모드 설정 복원
window.addEventListener('load', function() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
});
