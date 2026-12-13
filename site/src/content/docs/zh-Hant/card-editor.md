---
title: "視覺化編輯器"
description: "卡片的視覺化編輯器，以及佈景主題可用來裝扮卡片的 CSS 變數。"
---

這個編輯器與 [Annuals 卡片](https://github.com/somansch/annuals#custom-dashboard-card)的相同，自由度也一樣：卡片顯示什麼，以及每個元素如何繪製——顏色、字體、大小、符號、背景——都在視覺化編輯器中設定，不需要 YAML，也不需要 card-mod。兩個面板，各有三個群組：

- **設定** ——*一般、內容、清單*：卡片顯示什麼。
- **版面配置** ——*一般、地圖、清單*：如何繪製。每個元素一個可收合的區塊——標題、徽章、項目的每一行、下拉選單、項目之間的分隔線——可設定顏色、字體、大小，若該元素有符號，也可設定符號。

每個欄位都有 **i** 加以說明，因此約 200 個設定的參考說明就是編輯器本身。編輯器只寫入與預設值不同的部分，因此完全在介面中設定的卡片，其 YAML 依然簡短。

![卡片編輯器：「設定」與「版面配置」面板，「版面配置」的「清單」分頁已開啟，項目的每個部分各有一個區塊](../../../assets/docs/tomtom-card-editor.png)

## CSS 變數

**版面配置** 面板的每個設定也都是自訂屬性——但路線線條與色帶除外，它們由卡片畫進地圖中——因此佈景主題不需任何人開啟編輯器就能裝扮卡片。名稱一律遵循同一規則：

```
--tomtom-<element>-<css-property>
```

`<element>` 是編輯器繪製它的區塊，`<css-property>` 則採用 CSS 的拼寫方式。`--tomtom-row-line2-font-size` 是項目第二行的字體大小。在卡片編輯器中的設定優先於變數，變數則優先於卡片自己的預設值。

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

各元素，以及各自接受哪些後綴——`-color`；`-font-size`、`-font-weight`、`-font-style`、`-text-transform`、`-text-decoration`、`-letter-spacing`；`-background`；`-icon-color`、`-icon-size`；`-size`：

| 變數前綴 | 元素 | 顏色 | 文字 | 背景 | 符號 | 大小 |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | 卡片標題 | ✓ | ✓ | | | |
| `--tomtom-sub-` | 資訊列 | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | 新標記 | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | 延誤徽章 | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | 沒有通報時的文字 | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | 即時路線的行車時間 | ✓ | ✓ | | | |
| `--tomtom-area-select-` | 項目下拉選單 | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | 「交通」按鈕 | ✓ | ✓ | | | |
| `--tomtom-planner-` | 規劃工具的面板 | | | ✓ | | |
| `--tomtom-plan-title-` | 規劃工具的標題 | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | 規劃工具的欄位名稱 | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | 規劃工具的按鈕 | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | 規劃路線的時間 | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | 其旁的概況 | ✓ | ✓ | | | |
| `--tomtom-refresh-` | 重新整理按鈕 | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | 項目的符號 | | | | | ✓ |
| `--tomtom-row-line1-` | 距離與類型 | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | 地點 | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | 描述 | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | 標籤 | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | 極簡版面：總計 | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | 極簡版面：新通報 | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | 極簡版面：塞車造成的延誤 | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | 彈出視窗清單中項目上的新標記 | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | 地圖上群組的通報 | ✓ | ✓ | ✓ | | |

獨立的變數：`--tomtom-card-background-color`、`-image`、`-size`、`-repeat` 與 `-opacity` 用於卡片的背景；`--tomtom-divider-color`、`-width` 與 `-style` 用於項目之間的分隔線；`--tomtom-highlight-background` 用於在地圖上被點擊之通報所對應的項目；`--tomtom-mini-total-fill-color` / `-opacity`、`--tomtom-mini-new-fill-color` / `-opacity`、`--tomtom-mini-delay-fill-color` / `-opacity` 則用於極簡版面該行各部分後方的填色。
