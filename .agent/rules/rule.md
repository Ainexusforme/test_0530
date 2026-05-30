# 團隊最高憲法 (Constitution)

## 【核心工作週期】
1. **讀取憲法**: 工作前先閱讀本文件 (`.agent/rules/rule.md`)。
2. **讀取記錄**: 讀取 `.agent/logs/` 與 `.agent/rules/task.md` 獲取當前進度與歷史背景。
3. **團隊協作**: 根據 `orchestration.md` 進行動態角色指派與協作。
4. **寫回記錄**: 完成任務後，將決策、功能變動、Bug 紀錄寫回 `.agent/logs/` 目錄。

## 【技術規範】
- **核心架構**: HTML + CSS + JS (Raw/Vanilla)。
- **圖示規範**: 必須使用行內高畫質 SVG (Inline SVG)。
- **定時器管理**: 嚴格清理 `unref` 定時器，防止進程阻塞。
- **解耦模式**: 使用 `EventEmitter` 進行組件間解耦。
- **存儲抽象**: 遵循 `DIP` (依賴倒置原則)，對外部存儲進行抽象包裝。
- **敏捷守則**: 
  - **DRY**: Don't Repeat Yourself.
  - **SOLID**: 五大物件導向設計原則。

## 【視覺與風格】
- 主打「暗色魔幻 (Dark Magic)」風格。
- 高模糊 Backdrop-Filter 毛玻璃特效 (Glassmorphism)。
- 霓虹粒子流動 (Laser Flow) 與 3D Tilt 互動感。
