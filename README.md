# buildings.ai demo

*by luke pan*

a minimal web app for detecting objects in building images using computer vision.

## what it does

• upload images of rooms/buildings
• detects objects using tensorflow.js + coco-ssd model
• shows technical details (bounding boxes, confidence scores, areas)
• clean, minimal interface

## tech stack

• **frontend**: next.js, react, tailwindcss
• **ai/ml**: tensorflow.js, coco-ssd model
• **deployment**: github, vercel-ready

## future plans

• implement yolo + ocr in backend for production
• add more building-specific object detection
• integrate with energy audit workflows
• whatever the team prefers :)

## quick start

```bash
cd web
npm install
npm run dev
```

open http://localhost:3000

## demo

perfect for showcasing computer vision skills in interviews. detects common objects like toilets, chairs, tvs, etc. with real technical data.

---

*built as an mvp to demonstrate ai/ml capabilities for energy auditing applications*
