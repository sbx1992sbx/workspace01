// 等待页面加载完成
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== 1. 实时时钟 ==========
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        document.getElementById('time').textContent = timeString;
    }
    updateTime();
    setInterval(updateTime, 1000);

    // ========== 2. 点击计数器 ==========
    let clickCount = 0;
    const clickBtn = document.getElementById('clickBtn');
    const countDisplay = document.getElementById('count');

    clickBtn.addEventListener('click', function() {
        clickCount++;
        countDisplay.textContent = clickCount;
        
        // 按钮动画效果
        clickBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            clickBtn.style.transform = 'scale(1)';
        }, 100);
        
        // 每10次给一个特殊反馈
        if (clickCount % 10 === 0) {
            clickBtn.textContent = `🎉 已点击 ${clickCount} 次！`;
            setTimeout(() => {
                clickBtn.textContent = '点我！';
            }, 1500);
        }
    });

    // ========== 3. 主题切换 ==========
    const colorBtns = document.querySelectorAll('.color-btn');
    
    colorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const color = this.getAttribute('data-color');
            
            if (color === 'default') {
                document.body.removeAttribute('data-theme');
            } else {
                document.body.setAttribute('data-theme', color);
            }
            
            // 保存主题偏好到本地存储
            localStorage.setItem('theme', color);
        });
    });

    // 页面加载时恢复主题
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && savedTheme !== 'default') {
        document.body.setAttribute('data-theme', savedTheme);
    }

    // ========== 4. 留言板 ==========
    const messageInput = document.getElementById('messageInput');
    const addMessageBtn = document.getElementById('addMessage');
    const messageList = document.getElementById('messageList');

    // 从本地存储加载留言
    let messages = JSON.parse(localStorage.getItem('messages') || '[]');
    renderMessages();

    function renderMessages() {
        messageList.innerHTML = '';
        messages.forEach((msg, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${escapeHtml(msg)}</span>
                <button class="delete-btn" data-index="${index}">删除</button>
            `;
            messageList.appendChild(li);
        });
        
        // 绑定删除按钮事件
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                messages.splice(index, 1);
                saveMessages();
                renderMessages();
            });
        });
    }

    function saveMessages() {
        localStorage.setItem('messages', JSON.stringify(messages));
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function addMessage() {
        const text = messageInput.value.trim();
        if (text === '') {
            messageInput.style.borderColor = '#ef4444';
            setTimeout(() => {
                messageInput.style.borderColor = '';
            }, 1000);
            return;
        }
        
        messages.unshift(text); // 新消息放前面
        if (messages.length > 20) {
            messages = messages.slice(0, 20); // 最多保留20条
        }
        
        saveMessages();
        renderMessages();
        messageInput.value = '';
        messageInput.focus();
    }

    addMessageBtn.addEventListener('click', addMessage);
    
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addMessage();
        }
    });

    // ========== 5. 控制台彩蛋 ==========
    console.log('%c🎉 欢迎来到测试网站！', 'font-size: 20px; color: #4f46e5; font-weight: bold;');
    console.log('%c如果你看到这个消息，说明一切运行正常。', 'font-size: 14px; color: #666;');
    
});
