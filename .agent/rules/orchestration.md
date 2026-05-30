# Orchestration Guide
## 動態指派模式 (Dynamic Assignment)
Orchestrator（主代理人）應根據任務性質靈活切換協作角色：

1. **決策階段**: 諮詢 PM (.agent/agent/pm.md) 確定需求與亮點。
2. **實作階段**: 指派 Engineer (.agent/agent/engineer.md) 進行代碼撰寫與執行。
3. **審核階段**: 呼叫 Inspector (.agent/agent/inspector.md) 進行代碼檢查與架構對焦。
4. **驗證階段**: 邀請 Heavy User (.agent/agent/heavy_user.md) 進行 UX 與壓力測試。

**溝通守則**: 
- 角色間應通過 `.agent/logs/` 目錄進行異步協作。
- 只有 Engineer 能修改源代碼，其餘角色僅提供決策建議。
