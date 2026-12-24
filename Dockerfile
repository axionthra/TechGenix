# Compile and validate the TypeScript frontend and assemble only production runtime assets.
FROM node:24-alpine AS build
WORKDIR /app
RUN npm install --global --ignore-scripts typescript@5.9.3
COPY frontend/ ./frontend/
COPY assets/ ./assets/
RUN tsc --strict --target ES2022 --module commonjs --outDir compiled frontend/*.ts
# Ensure browser scripts stay classic scripts (no CommonJS exports wrapper).
RUN ! grep -Eq '\bexports\b' compiled/navigation.js && ! grep -Eq '\bexports\b' compiled/healthcare-runtime.js
RUN node -e 'const fs = require("node:fs"); const path = require("node:path"); const {documents, robotsTxt, sitemapXml} = require("./compiled/site.js"); fs.mkdirSync("pages", {recursive: true}); fs.mkdirSync("public", {recursive: true}); for (const {path: route, markup} of documents) { const out = path.join("pages", (route.slice(1) || "home") + ".html"); fs.mkdirSync(path.dirname(out), {recursive: true}); fs.writeFileSync(out, markup); } fs.writeFileSync("public/robots.txt", robotsTxt); fs.writeFileSync("public/sitemap.xml", sitemapXml);'
RUN mkdir -p dist-assets/backgrounds dist-assets/diagrams dist-assets/effects/fluted-glass \
             dist-assets/icons dist-assets/img dist-assets/layout \
             dist-assets/moments/word-highlight dist-assets/moments/iris-opens \
             dist-assets/motion dist-assets/ui && \
    cp assets/auralane.svg assets/home.css assets/navigation.css assets/axionethra.css \
       assets/system.css assets/system.js assets/detail-boot.js assets/theme-boot.js \
       compiled/navigation.js compiled/healthcare-runtime.js dist-assets/ && \
    mv dist-assets/navigation.js dist-assets/site-nav.js && \
    mv dist-assets/healthcare-runtime.js dist-assets/healthcare.js && \
    cp assets/backgrounds/backgrounds.css assets/backgrounds/backgrounds.js dist-assets/backgrounds/ && \
    cp assets/diagrams/diagram.css assets/diagrams/diagram.js assets/diagrams/mount.js \
       assets/diagrams/presets.json dist-assets/diagrams/ && \
    cp assets/effects/fx.js dist-assets/effects/ && \
    cp assets/effects/fluted-glass/effect.js assets/effects/fluted-glass/meta.json dist-assets/effects/fluted-glass/ && \
    cp assets/icons/icon.css assets/icons/*.svg dist-assets/icons/ && \
    cp assets/img/photo-f25407621-500.webp assets/img/photo-f25407621-960.webp dist-assets/img/ && \
    cp assets/layout/layout.css assets/layout/layout.js dist-assets/layout/ && \
    cp assets/moments/moments.js assets/moments/lib.js dist-assets/moments/ && \
    cp assets/moments/word-highlight/moment.css assets/moments/word-highlight/moment.js dist-assets/moments/word-highlight/ && \
    cp assets/moments/iris-opens/moment.css assets/moments/iris-opens/moment.js dist-assets/moments/iris-opens/ && \
    cp assets/motion/motion.css assets/motion/motion.js dist-assets/motion/ && \
    cp assets/ui/base.css assets/ui/cards.css assets/ui/ui.js dist-assets/ui/ && \
    for u in window pipeline-board code checklist notify stat toggles; do \
      mkdir -p "dist-assets/ui/$u" && \
      cp "assets/ui/$u/fragment.css" "assets/ui/$u/fragment.js" "dist-assets/ui/$u/"; \
    done && \
    sed -n 's/.*data:image\/webp;base64,\([^"]*\)".*/\1/p' assets/auralane.svg | base64 -d > dist-assets/auralane.webp && \
    test -s dist-assets/auralane.webp

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist-assets/ /usr/share/nginx/html/assets/
COPY --from=build /app/pages/ /usr/share/nginx/html/pages/
COPY --from=build /app/public/ /usr/share/nginx/html/

EXPOSE 80
