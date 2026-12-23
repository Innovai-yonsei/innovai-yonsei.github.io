module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
  safelist: [
    "is-visible",
    "navbar-scrolled",
    "spotlight-active",
    "reveal-on-scroll",
    "innovai-bg-fixed",
    "innovai-foreground",
    "innovai-hero",
    "innovai-navbar",
    "innovai-bento-card",
    "innovai-notice-item",
    "innovai-seminar-card",
  ],
};
