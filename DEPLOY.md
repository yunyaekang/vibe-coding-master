# 배포 가이드

## GitHub 업로드
git init
git add .
git commit -m "feat: 생성형 AI 바이브코딩 마스터 과정 2기 홍보앱"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vibe-coding-master.git
git push -u origin main

## Netlify 배포
1. https://app.netlify.com 접속 → "Add new site" → "Import from Git"
2. GitHub 연동 → vibe-coding-master 저장소 선택
3. Build command: npm run build
4. Publish directory: dist
5. Deploy 클릭
