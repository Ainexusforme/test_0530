document.addEventListener('DOMContentLoaded', () => {
    initCalculator();
    initSimulator();
    initCopy();
    initHeaderScroll();
});

/**
 * 1. 工時與成本計算器
 */
function initCalculator() {
    const hoursInput = document.getElementById('hours');
    const wageInput = document.getElementById('wage');
    const hoursVal = document.getElementById('hours-val');
    const wageVal = document.getElementById('wage-val');
    const lostHours = document.getElementById('lost-hours');
    const lostCost = document.getElementById('lost-cost');

    const update = () => {
        const h = parseInt(hoursInput.value);
        const w = parseInt(wageInput.value);
        
        hoursVal.textContent = `${h} 小時`;
        wageVal.textContent = `$${w}`;
        
        const monthlyHours = h * 20; // 假設每月 20 個工作日
        const monthlyCost = monthlyHours * w;
        
        lostHours.textContent = `${monthlyHours}h`;
        lostCost.textContent = `$${monthlyCost.toLocaleString()}`;
    };

    hoursInput.addEventListener('input', update);
    wageInput.addEventListener('input', update);
    update();
}

/**
 * 2. 互動式工作流模擬器
 */
const FLOWS = {
    accountant: {
        name: "會計師流",
        steps: [
            { agent: 'pm', thought: "分析傳票結構，規劃自動化對帳邏輯...", delay: 1000 },
            { agent: 'engineer', thought: "實作光學字元辨識 (OCR) 接口與數據清洗器...", delay: 1500 },
            { agent: 'inspector', thought: "審查財務數據的一致性與 ACID 合規性...", delay: 1200 },
            { agent: 'user', thought: "模擬大批量傳票匯入，測試對帳成功率...", delay: 1000 }
        ]
    },
    lawyer: {
        name: "律師流",
        steps: [
            { agent: 'pm', thought: "定義合約風險矩陣與敏感詞庫...", delay: 1000 },
            { agent: 'engineer', thought: "構建 RAG 檢索增強系統以讀取法律條文...", delay: 1500 },
            { agent: 'inspector', thought: "驗證法規更新時效性與索引精準度...", delay: 1200 },
            { agent: 'user', thought: "輸入複雜併購案合約，檢查風險標註完整度...", delay: 1000 }
        ]
    },
    researcher: {
        name: "研究員流",
        steps: [
            { agent: 'pm', thought: "確定研究主題與學術論文來源網域...", delay: 1000 },
            { agent: 'engineer', thought: "編寫爬蟲與自動化摘要引擎...", delay: 2000 },
            { agent: 'inspector', thought: "檢查文獻引用格式與邏輯推論嚴謹性...", delay: 1500 },
            { agent: 'engineer', thought: "生成視覺化趨勢圖表與對比矩陣...", delay: 1500 },
            { agent: 'user', thought: "針對特定醫療領域進行深挖，驗證產出深度...", delay: 1200 }
        ]
    },
    dev: {
        name: "工程師開發流",
        steps: [
            { agent: 'pm', thought: "解析 Feature 需求，定義 API 規格書...", delay: 1000 },
            { agent: 'engineer', thought: "實作核心邏輯並進行單元測試 (TDD)...", delay: 1500 },
            { agent: 'inspector', thought: "代碼審查：檢查是否存在 Race Condition 與技術債...", delay: 1200 },
            { agent: 'user', thought: "壓力測試：模擬高併發請求，反饋 UI 交互延遲...", delay: 1000 }
        ]
    }
};

function initSimulator() {
    const startBtn = document.getElementById('start-sim');
    const consoleOutput = document.getElementById('console-output');
    const roleBtns = document.querySelectorAll('.role-btn');
    const nodes = document.querySelectorAll('.node');
    const topoArea = document.getElementById('topology');
    const topoLines = document.getElementById('topo-svg');
    
    let currentFlowKey = 'accountant';
    let isRunning = false;

    // 角色切換
    roleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (isRunning) return;
            roleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFlowKey = btn.dataset.flow;
            resetSim();
        });
    });

    const resetSim = () => {
        consoleOutput.innerHTML = '<div class="line system">> 準備就緒：' + FLOWS[currentFlowKey].name + '</div>';
        nodes.forEach(n => n.classList.remove('active'));
    };

    const log = (text, type = 'system') => {
        const div = document.createElement('div');
        div.className = `line ${type}`;
        div.textContent = type === 'thought' ? `🧠 [${text.agent.toUpperCase()}] 思考中: ${text.thought}` : `> ${text}`;
        consoleOutput.appendChild(div);
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    };

    const runStep = async (step) => {
        const node = document.querySelector(`.node[data-agent="${step.agent}"]`);
        nodes.forEach(n => n.classList.remove('active'));
        if (node) node.classList.add('active');
        
        log(step, 'thought');
        await new Promise(r => setTimeout(r, step.delay));
    };

    startBtn.addEventListener('click', async () => {
        if (isRunning) return;
        isRunning = true;
        startBtn.disabled = true;
        startBtn.textContent = "執行中...";
        
        resetSim();
        const flow = FLOWS[currentFlowKey];
        
        for (const step of flow.steps) {
            await runStep(step);
        }

        nodes.forEach(n => n.classList.remove('active'));
        log("協作流程完成，生成 JSON 成果...", "success");
        
        await new Promise(r => setTimeout(r, 800));
        
        showResult(flow);
        
        isRunning = false;
        startBtn.disabled = false;
        startBtn.textContent = "啟動協作模擬";
    });

    // 簡單的 3D Tilt 效果
    document.addEventListener('mousemove', (e) => {
        const cards = document.querySelectorAll('.glass-card');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
                const xc = rect.width / 2;
                const yc = rect.height / 2;
                const dx = x - xc;
                const dy = y - yc;
                card.style.transform = `perspective(1000px) rotateY(${dx / 20}deg) rotateX(${-dy / 20}deg) translateY(-5px)`;
            } else {
                card.style.transform = '';
            }
        });
    });
}

function showResult(flow) {
    const modal = document.getElementById('result-modal');
    const jsonResult = document.getElementById('json-result');
    
    const result = {
        timestamp: new Date().toISOString(),
        flow_name: flow.name,
        status: "COMPLETED",
        output: {
            summary: `已成功執行 ${flow.steps.length} 個協作節點`,
            agent_contributions: flow.steps.map(s => s.agent)
        },
        metadata: {
            engine: "Orchestra-v1.0",
            mode: "Magic-Dark"
        }
    };
    
    jsonResult.textContent = JSON.stringify(result, null, 2);
    modal.style.display = 'flex';
}

window.closeModal = () => {
    document.getElementById('result-modal').style.display = 'none';
};

/**
 * 3. 複製功能
 */
function initCopy() {
    const btn = document.querySelector('.copy-btn');
    btn.addEventListener('click', () => {
        const code = document.getElementById('code-block').textContent;
        navigator.clipboard.writeText(code).then(() => {
            const originalText = btn.textContent;
            btn.textContent = '已複製！';
            setTimeout(() => btn.textContent = originalText, 2000);
        });
    });
}

/**
 * 4. Header 滾動隱藏
 */
function initHeaderScroll() {
    let lastScrollY = window.scrollY;
    const header = document.querySelector('.glass-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        lastScrollY = window.scrollY;
    });
}
