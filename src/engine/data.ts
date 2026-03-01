export const videoData = {
  "project": "Alibaba ($BABA) Investment Report",
  "ticker": "BABA",
  "colors": {
    "primary": "#FFD700",
    "secondary": "#00BFFF",
    "accent": "#00FF7F",
    "background": "#0A0E17"
  },
  "scenes": [
    {
      "id": "scene_1_intro",
      "duration_frames": 150,
      "title": "Investment Thesis: The High-Growth Pivot",
      "bg_path": "bg/intro.jpg",
      "graphics_path": "graphics/NodeNetwork.svg",
      "kpis": [
        {"label": "Ticker", "value": "$BABA"},
        {"label": "Recommendation", "value": "BUY"},
        {"label": "Price Target", "value": 151.12, "prefix": "$", "component": "AnimatedCounter"},
        {"label": "Potential Upside", "value": 28.5, "suffix": "%", "component": "AnimatedCounter"}
      ],
      "hud_elements": ["TargetingReticle", "StatusPill"],
      "visual_effects": ["Vignette", "Scanline"],
      "bg_mood": "Deep Space Blue, High Data Density"
    },
    {
      "id": "scene_2_market",
      "duration_frames": 180,
      "title": "Dominant Market Position",
      "template": "KeyStatsScene",
      "bg_path": "bg/market.jpg",
      "graphics_path": "graphics/HexGrid.svg",
      "stats": [
        {"label": "E-commerce Share", "value": 50, "suffix": "%", "component": "ProgressRing"},
        {"label": "Cloud Share", "value": 34, "suffix": "%", "component": "ProgressRing"},
        {"label": "Active Users", "value": 900, "suffix": "M+", "component": "AnimatedCounter"}
      ],
      "hud_elements": ["CornerBracket", "StatusPill"],
      "visual_effects": ["Scanline"],
      "bg_mood": "Network Topology, Connectivity"
    },
    {
      "id": "scene_3_growth",
      "duration_frames": 200,
      "title": "Financial Growth Trajectory",
      "template": "KeyStatsScene",
      "bg_path": "bg/growth.jpg",
      "graphics_path": "graphics/AICloud.svg",
      "stats": [
        {"label": "Revenue (FY24)", "value": 996, "prefix": "$", "suffix": "B", "trend": [853, 868, 925, 996], "component": "Sparkline"},
        {"label": "Cloud Growth", "value": 13, "suffix": "%", "component": "AnimatedCounter"},
        {"label": "Free Cash Flow", "value": 25, "prefix": "$", "suffix": "B", "component": "AnimatedCounter"}
      ],
      "hud_elements": ["StatusPill"],
      "visual_effects": ["Scanline", "GlitchEffect"],
      "bg_mood": "Silicon Pulse, Neon Tech"
    },
    {
      "id": "scene_4_valuation",
      "duration_frames": 180,
      "title": "Deep Value Dislocation",
      "bg_path": "bg/valuation.jpg",
      "graphics_path": "graphics/ValuationScale.svg",
      "kpis": [
        {"label": "Forward P/E", "value": 11.92, "component": "AnimatedCounter"},
        {"label": "Cash / Mkt Cap", "value": 40, "suffix": "%", "component": "ProgressRing"}
      ],
      "hud_elements": ["CornerBracket", "StatusPill"],
      "visual_effects": ["Vignette", "Scanline"],
      "bg_mood": "Golden Ratio, Precision Finance"
    },
    {
      "id": "scene_5_conclusion",
      "duration_frames": 180,
      "title": "Strategic Verdict: BUY",
      "bg_path": "bg/conclusion.jpg",
      "graphics_path": "graphics/ShieldConclusion.svg",
      "kpis": [
        {"label": "Recommendation", "value": "BUY"},
        {"label": "Target Price", "value": 151.12, "prefix": "$", "component": "AnimatedCounter"}
      ],
      "hud_elements": ["StatusPill"],
      "visual_effects": ["Vignette"],
      "bg_mood": "Solid Resolve, Dark Metallic"
    }
  ]
};
