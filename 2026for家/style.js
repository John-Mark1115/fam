document.addEventListener('DOMContentLoaded', () => {
    const starArea = document.querySelector('#interaction-area');
    const starSvg = document.querySelector('.sync-star');
    const progress = document.querySelector('#sync-progress');
    const syncStage = document.querySelector('#sync-stage');
    const messageStage = document.querySelector('#message-stage');
    const letterContent = document.querySelector('#letter-content');
    const watchBtn = document.querySelector('.watch-btn');
    const bgMusic = document.querySelector('#bgMusic');
    const notice = document.querySelector('#entry-notice');
    const dismissBtn = document.querySelector('.dismiss-btn');

    // 祝福語內容
    const message = "願新的一年，\n\n\n\n\n大家所有期待都能如約而至! \n\n\n\n\n像是輔輔學會雷之呼吸、\n\n\n\n\n壕壕和樂翔合照、\n\n\n\n\n\n均均去成都旅遊,etc (x) \n\n\n\n\n未來的日子，\n\n\n\n\n\n\n 阿!\n\n\n\n\n\n\n\n\n\n我辭窮了......\n\n\n最後~\n\n\n\n\n\n\n祝親愛的家人們\n\n\n新年快樂、\n\n\n\n萬事順利、\n\n\n\n 心想事成、\n\n\n\n財源廣進。 ";

    let syncValue = 0;
    let isFinished = false;
    let pressTimer = null;
    let retreatTimer = null;

    // 1. 關閉引導通知並開啟音樂
    dismissBtn.addEventListener('click', () => {
        notice.style.opacity = '0';
        setTimeout(() => notice.classList.add('hide'), 1000);
        if (bgMusic.paused) {
            bgMusic.play().catch(() => console.log("等待更多互動來播放音樂"));
        }
    });

    // 2. 開始集氣邏輯
    const startSync = (e) => {
        if (isFinished) return;
        if (retreatTimer) clearInterval(retreatTimer); // 按下時停止倒退

        pressTimer = setInterval(() => {
            syncValue += 1.0; // 增加速度
            if (syncValue >= 100) {
                syncValue = 100;
                clearInterval(pressTimer);
                completeSync();
            }
            updateUI();
        }, 25);
    };

    // 3. 停止集氣並開始「緩慢倒退」
    const stopSync = () => {
        if (isFinished) return;
        if (pressTimer) clearInterval(pressTimer);

        retreatTimer = setInterval(() => {
            if (syncValue > 0) {
                syncValue -= 0.6; // 倒退速度比增加慢一點點，較好上手
                updateUI();
            } else {
                syncValue = 0;
                clearInterval(retreatTimer);
            }
        }, 30);
    };

    function updateUI() {
        progress.style.width = `${syncValue}%`;
        starSvg.style.transform = `scale(${1 + (syncValue / 350)}) rotate(${syncValue * 0.4}deg)`;
        starSvg.style.fill = `rgba(255, 235, 173, ${syncValue / 100})`;
    }

    // 事件監聽 (支援手機與電腦)
    starArea.addEventListener('mousedown', startSync);
    window.addEventListener('mouseup', stopSync);
    starArea.addEventListener('touchstart', (e) => {
        e.preventDefault(); // 防止手機彈出選單
        startSync();
    }, {passive: false});
    window.addEventListener('touchend', stopSync);

    // 4. 集氣完成切換畫面
    function completeSync() {
        isFinished = true;
        clearInterval(pressTimer);
        clearInterval(retreatTimer);
        
        syncStage.style.filter = 'blur(20px)';
        syncStage.style.opacity = '0';
        
        setTimeout(() => {
            syncStage.classList.add('hide');
            messageStage.classList.remove('hide');
            startTypewriter(message);
        }, 1000);
    }

    // 5. 逐字打字效果
    function startTypewriter(text) {
        let index = 0;
        letterContent.innerHTML = ''; 
        const chars = text.split('').map(char => {
            const span = document.createElement('span');
            span.className = 'char';
            char === '\n' ? span.innerHTML = '<br>' : span.innerText = char;
            letterContent.appendChild(span);
            return span;
        });

        function showNext() {
            if (index < chars.length) {
                chars[index].classList.add('revealed');
                index++;
                setTimeout(showNext, 120); 
            } else {
                setTimeout(() => {
                    watchBtn.classList.add('show-btn');
                }, 600);
            }
        }
        showNext();
    }
});