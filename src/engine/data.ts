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
      "id": "scene_1",
      "duration_frames": 150,
      "title": "Investment Strategy: BABA",
      "subtitle": "Strong Buy Recommendation",
      "bg_path": "bg/scene1.jpg",
      "illustration_path": "assets/scene1.png",
      "graphics_path": "graphics/scene1_blueprint.svg",
      "kpis": [
        {"label": "Ticker", "value": "$BABA"},
        {"label": "Price Target", "value": 151.12, "prefix": "$", "component": "AnimatedCounter"}
      ],
      "hud_elements": ["TargetingReticle", "StatusPill"],
      "visual_effects": ["Vignette", "Scanline"],
      "camera": "Slow Zoom In"
    },
    {
      "id": "scene_2",
      "duration_frames": 180,
      "template": "KeyStatsScene",
      "title": "Market Dominance",
      "subtitle": "Core Commerce Leadership",
      "bg_path": "bg/scene2.jpg",
      "illustration_path": "assets/scene2.png",
      "graphics_path": "graphics/scene2_network.svg",
      "stats": [
        {"label": "E-commerce Share", "value": 50, "suffix": "%", "component": "ProgressRing"},
        {"label": "Active Users", "value": 900, "suffix": "M+", "component": "AnimatedCounter"}
      ],
      "hud_elements": ["CornerBracket", "StatusPill"],
      "visual_effects": [],
      "camera": "Pan Right"
    },
    {
      "id": "scene_3",
      "duration_frames": 200,
      "template": "KeyStatsScene",
      "title": "The AI & Cloud Engine",
      "subtitle": "High-Growth Sectors",
      "bg_path": "bg/scene3.jpg",
      "illustration_path": "assets/scene3.png",
      "graphics_path": "graphics/scene3_cloud.svg",
      "stats": [
        {"label": "Cloud Share", "value": 34, "suffix": "%", "component": "ProgressRing"},
        {"label": "Cloud Growth", "value": 13, "suffix": "%", "component": "AnimatedCounter"}
      ],
      "hud_elements": ["StatusPill"],
      "visual_effects": ["Scanline", "GlitchEffect"],
      "camera": "Tilt Up"
    },
    {
      "id": "scene_4",
      "duration_frames": 180,
      "template": "KeyStatsScene",
      "title": "Financial Resilience",
      "subtitle": "Scaling Top & Bottom Lines",
      "bg_path": "bg/scene4.jpg",
      "illustration_path": "assets/scene4.png",
      "graphics_path": "graphics/scene4_barchart.svg",
      "stats": [
        {"label": "Revenue (FY25)", "value": 996, "prefix": "$", "suffix": "B", "trend": [853, 868, 925, 996], "component": "Sparkline"},
        {"label": "Net Income", "value": 100, "suffix": "% Growth", "component": "AnimatedCounter"}
      ],
      "hud_elements": ["CornerBracket", "StatusPill"],
      "visual_effects": [],
      "camera": "Dolly Out"
    },
    {
      "id": "scene_5",
      "duration_frames": 180,
      "title": "Valuation & Conclusion",
      "subtitle": "A Compelling Entry Point",
      "bg_path": "bg/scene5.jpg",
      "illustration_path": "assets/scene5.png",
      "graphics_path": "graphics/scene5_buyseal.svg",
      "kpis": [
        {"label": "Forward P/E", "value": 11.92, "component": "AnimatedCounter"},
        {"label": "Upside Potential", "value": 28.5, "suffix": "%", "component": "AnimatedCounter"}
      ],
      "hud_elements": ["StatusPill"],
      "visual_effects": ["Vignette"],
      "camera": "Rotate around Center"
    }
  ]
};

