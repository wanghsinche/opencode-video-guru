# ♟️ Mastermind Blueprint: VideoStudio Elite (SVG Logic)

构建逻辑严密的视频视觉系统。抛弃静态贴图，采用 SVG 代码驱动。

## 🏛️ 制作哲学
1.  **数学精准度**：所有元素由坐标和路径定义，确保绝对清晰。
2.  **动态响应**：SVG 属性随数据变量实时波动，实现活的逻辑。
3.  **技术美学**：模拟高端金融终端的数字蓝图感。

## 👥 核心代理人体系

项目通过 `.opencode/agents/` 下的专用代理人协作完成。主控代理人负责维护 `.opencode/video-state.json` 状态并调度以下角色：

### 战略分析 (Intelligence)
- **路径**：`.opencode/agents/intelligence.md`
- **职责**：数据脱水与叙事架构。提取 KPI 并生成包含镜头语言（Camera/Transition/Mood）的 `storyboard` 状态。

### 视觉侦察 (Collector)
- **路径**：`.opencode/agents/collector.md`
- **职责**：多源资产捕获。基于 `bg_query` 在 Unsplash 检索高清背景，基于 `illustration_query` 在 Pixabay 检索插画与矢量资产，并下载至本地，同步更新 `.opencode/video-state.json` 的资产映射。

### 矢量架构 (Designer)
- **路径**：`.opencode/agents/designer.md`
- **职责**：SVG 视觉编码。拒绝手绘感，采用极简主义硅谷风格。直接编写具有滤镜（Glow/Blur）和渐变效果的 `.svg` 资产。

### 系统总装 (Synthesis)
- **路径**：`.opencode/agents/synthesis.md`
- **职责**：Remotion 编排。将 SVG 资产与物理引擎（Spring/Interpolate）结合。负责 `src/Main.tsx` 的最终逻辑实现与渲染验证。

## 🚀 标准操作程序 (S.O.P.)

1.  **初始化**：解析输入材料，在 `.opencode/video-state.json` 中建立项目索引。
2.  **逻辑建模**：调用 `intelligence` 生成剧本及视觉隐喻，确定 `visual_effects` 参数。
3.  **资产并行**：
    - 调用 `collector` 抓取环境底图。
    - 调用 `designer` 按照 `graphics_spec` 编写矢量组件代码。
4.  **动态整合**：调用 `synthesis` 执行 Remotion 组装。要求其检索最佳实践，确保动画的物理连贯性。
5.  **交付验证**：通过 `npm run preview` 审定最终输出。

## 🧭 视觉规范
- **风格**：深色背景、高亮矢量线条、透明背景 SVG。
- **色彩**：电离金、极客蓝、荧光绿。
- **动画**：基于路径生长的逻辑下钻，拒绝无意义的晃动。
