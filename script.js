document.addEventListener('DOMContentLoaded', () => {
    const messages = [
        "天寒请添暖衣",
        "暖意过此冬",
        "冬安念君暖",
        "热汤暖胃",
        "牵挂暖心",
        "记得吃饱",
        "我想你在立冬",
        "这个冬天一起",
        "见一面就冬天",
        "你的手我来暖",
        "盼下一次相见",
        "立冬安康",
        "顺问君安",
        "冬日万安",
        "心暖不畏冬寒",
        "围炉向暖",
        "喜乐安宁",
        "立冬快乐",
        "冬安祝好",
        "温暖如你",
        "冬亦如春",
        "寒潮你是暖源",
        "盼春也更盼你"
    ];

    const bgMusic = document.getElementById('bgMusic');

    // 显示初始模态框
    const initialModal = document.getElementById('initial-modal');
    initialModal.classList.add('show');

    // 点击打开礼物按钮的事件处理
    document.getElementById('openGift').addEventListener('click', () => {
        initialModal.classList.remove('show');

        // 修复音乐播放问题，添加错误处理和用户交互
        if (bgMusic) {
            bgMusic.play().catch(error => {
                console.log('音乐播放失败:', error);
            });
        }

        setTimeout(() => {
            createRandomEffect();
        }, 500);
    });

    // 动画类型 - 只保留流畅简单的动画
    const animationTypes = ['fade', 'scale', 'zoom'];

    // 颜色方案
    const colorSchemes = [
        { name: 'warm', hues: [0, 60], sat: [70, 100], light: [60, 90] }, // 暖色系
        { name: 'cool', hues: [180, 240], sat: [60, 90], light: [65, 85] }, // 冷色系
        { name: 'pastel', hues: [0, 360], sat: [40, 70], light: [75, 95] }, // 粉彩色系
        { name: 'vibrant', hues: [0, 360], sat: [80, 100], light: [50, 70] }, // 鲜艳色系
        { name: 'autumn', hues: [10, 40], sat: [70, 95], light: [55, 75] }, // 秋季色系
    ];

    function createRandomEffect() {
        // 清除之前的内容
        const main = document.getElementById('main');
        const existingModals = main.querySelectorAll('.message-modal');
        existingModals.forEach(modal => modal.remove());

        // 随机选择效果（只使用心形）
        const animationType = animationTypes[Math.floor(Math.random() * animationTypes.length)];
        const colorScheme = colorSchemes[Math.floor(Math.random() * colorSchemes.length)];
        const count = 30 + Math.floor(Math.random() * 40); // 30-70个窗口
        const scale = 0.2 + Math.random() * 0.3; // 随机缩放

        // 生成心形坐标点
        const points = generateHeartCoordinates(count, scale);

        // 打乱消息顺序
        const shuffledMessages = [...messages].sort(() => Math.random() - 0.5);

        // 创建弹窗
        points.forEach((point, index) => {
            const modal = document.createElement('div');
            modal.className = `message-modal mac-style animation-${animationType}`;
            // 使用 left 和 top 定位，配合 transform: translate(-50%, -50%) 实现中心点定位
            modal.style.left = point.x + 'px';
            modal.style.top = point.y + 'px';
            modal.style.transformOrigin = 'center center';
            modal.innerHTML = shuffledMessages[index % messages.length];

            // 应用随机颜色
            const hue = colorScheme.hues[0] + Math.random() * (colorScheme.hues[1] - colorScheme.hues[0]);
            const saturation = colorScheme.sat[0] + Math.random() * (colorScheme.sat[1] - colorScheme.sat[0]);
            const lightness = colorScheme.light[0] + Math.random() * (colorScheme.light[1] - colorScheme.light[0]);
            const hue2 = hue + (Math.random() * 40 - 20); // 渐变色偏移

            modal.style.background = `linear-gradient(${135 + Math.random() * 90}deg, 
                hsla(${hue}, ${saturation}%, ${lightness}%, 0.95),
                hsla(${hue2}, ${saturation}%, ${lightness}%, 0.95))`;

            // 固定字体大小，确保窗口大小一致（以6个字为标准，紧凑显示）
            modal.style.fontSize = '13px';

            // 添加轻微随机旋转（在动画完成后）
            const rotation = (Math.random() - 0.5) * 6;
            setTimeout(() => {
                if (modal.classList.contains('show') && modal.parentNode) {
                    modal.style.transition = 'transform 0.2s ease';
                    modal.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
                }
            }, 400);

            main.appendChild(modal);

            // 错开显示动画，确保按顺序弹出
            // 固定间隔为 160ms（扩大四倍），加上小的随机偏移（不超过 40ms）以保证顺序
            const delay = index * 160 + Math.random() * 40;

            // 使用 requestAnimationFrame 优化动画性能
            requestAnimationFrame(() => {
                setTimeout(() => {
                    if (modal.parentNode) {
                        modal.classList.add('show');
                    }
                }, delay);
            });
        });
    }

    // 心形坐标生成
    function generateHeartCoordinates(count, scale) {
        const points = [];
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        // 在手机上调整缩放比例，确保心形能完全显示
        const isMobile = window.innerWidth <= 480;
        const adjustedScale = isMobile ? Math.min(scale, 0.35) : scale;

        // 根据屏幕尺寸动态调整心形大小
        const screenSize = Math.min(window.innerWidth, window.innerHeight);
        const maxSize = isMobile ? screenSize * 0.8 : screenSize * 0.6;
        const size = maxSize * adjustedScale;

        for (let i = 0; i < count; i++) {
            const t = (i / count) * 2 * Math.PI;
            const x = centerX + size * (16 * Math.pow(Math.sin(t), 3)) / 16;
            const y = centerY - size * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16;
            // 不添加偏移，使用 CSS transform 居中定位
            points.push({ x, y });
        }
        return points;
    }

});