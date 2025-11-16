function changePage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Remove active class from all nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));

    // Show selected page
    document.getElementById(pageId).classList.add('active');

    // Add active class to clicked nav item
    // We need to find the nav item that corresponds to the pageId
    const targetNavItem = Array.from(navItems).find(item => item.getAttribute('onclick') === `changePage('${pageId}')`);
    if (targetNavItem) {
        targetNavItem.classList.add('active');
    }


    // Scroll to top when changing pages
    window.scrollTo(0, 0);
}

// Time selector functionality for monitoring page
document.addEventListener('DOMContentLoaded', function() {
    const timeButtons = document.querySelectorAll('.time-btn');
    
    timeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons in the same group
            const parentChart = this.closest('.monitoring-chart');
            parentChart.querySelectorAll('.time-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            // Add active class to clicked button
            this.classList.add('active');
        });
    });

    // Animate EMG value
    const emgValue = document.querySelector('.stat-card-large .stat-value');
    if (emgValue) {
        setInterval(() => {
            const currentValue = parseInt(emgValue.textContent);
            const newValue = currentValue + Math.floor(Math.random() * 21) - 10; // Random change between -10 to +10
            const clampedValue = Math.max(200, Math.min(300, newValue)); // Keep between 200-300
            emgValue.textContent = clampedValue;
        }, 2000);
    }

    // Animate Flexion Angle
    const flexionValue = document.querySelector('.stat-card-small.blood .stat-value');
    if (flexionValue) {
        setInterval(() => {
            const currentValue = parseInt(flexionValue.textContent);
            const newValue = currentValue + Math.floor(Math.random() * 11) - 5; // Random change between -5 to +5
            const clampedValue = Math.max(30, Math.min(60, newValue)); // Keep between 30-60
            flexionValue.textContent = clampedValue;
        }, 3000);
    }

    // Animate Strength
    const strengthValue = document.querySelector('.stat-card-small.weight .stat-value');
    if (strengthValue) {
        setInterval(() => {
            const currentValue = parseInt(strengthValue.textContent);
            const newValue = currentValue + Math.floor(Math.random() * 11) - 5; // Random change between -5 to +5
            const clampedValue = Math.max(60, Math.min(85, newValue)); // Keep between 60-85
            strengthValue.textContent = clampedValue;
        }, 3500);
    }

    // Animate Battery percentages
    const batteries = document.querySelectorAll('.device-detail-value');
    batteries.forEach((battery, index) => {
        if (battery.textContent.includes('%')) {
            setInterval(() => {
                const currentValue = parseInt(battery.textContent);
                if (!isNaN(currentValue)) {
                    const newValue = currentValue + Math.floor(Math.random() * 3) - 1; // Random change between -1 to +1
                    const clampedValue = Math.max(75, Math.min(100, newValue)); // Keep between 75-100
                    battery.textContent = clampedValue + '%';
                }
            }, 5000 + (index * 1000));
        }
    });

    // Animate graph lines
    function animateWaveLine(polyline, isMonitoring = false) {
        const points = polyline.getAttribute('points').split(' ');
        
        setInterval(() => {
            const newPoints = points.map(point => {
                const [x, y] = point.split(',').map(Number);
                const randomY = y + (Math.random() * 20 - 10); // Random variation
                return `${x},${Math.max(10, Math.min(190, randomY))}`;
            });
            polyline.setAttribute('points', newPoints.join(' '));
        }, isMonitoring ? 1500 : 2500);
    }

    // Animate all wave lines in stat cards
    document.querySelectorAll('.stat-graph .wave-line').forEach(line => {
        animateWaveLine(line, false);
    });

    // Animate all chart wave lines
    document.querySelectorAll('.chart-wave-line').forEach(line => {
        animateWaveLine(line, true);
    });

    // Animate accuracy percentages in timeline
    const accuracyValues = document.querySelectorAll('.timeline-stat-value');
    accuracyValues.forEach((value, index) => {
        const parentStat = value.closest('.timeline-stat');
        const label = parentStat.querySelector('.timeline-stat-label');
        
        if (label && label.textContent === 'Accuracy') {
            setInterval(() => {
                const currentValue = parseInt(value.textContent);
                const newValue = currentValue + Math.floor(Math.random() * 5) - 2; // Random change between -2 to +2
                const clampedValue = Math.max(75, Math.min(95, newValue)); // Keep between 75-95
                value.textContent = clampedValue;
            }, 4000 + (index * 500));
        }
    });

    // Update time display
    function updateTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const timeDisplay = document.querySelector('.status-bar span:first-child');
        if (timeDisplay) {
            timeDisplay.textContent = `${hours}:${minutes}`;
        }
    }
    updateTime();
    setInterval(updateTime, 60000); // Update every minute
});

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});