#!/usr/bin/env python3
"""src/ 의 파일을 한 장짜리 index.html 로 묶는다. 사용법: python3 build.py"""
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
URL = 'https://joilnam.github.io/tori-adventure/'  # 주소가 바뀌면 여기만 고친다
TITLE = '토리의 모험'
DESC = '무서워… 그치만 궁금해! 겁 많은 강아지 토리가 침대에서 단풍 공원까지 한 걸음씩 나아가는 픽셀 게임'
ORDER = ['art', 'things', 'rooms', 'sound', 'engine', 'view', 'story', 'walk', 'main']

HEAD = f'''<meta name="description" content="{DESC}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ko_KR">
<meta property="og:title" content="{TITLE}">
<meta property="og:description" content="{DESC}">
<meta property="og:url" content="{URL}">
<meta property="og:image" content="{URL}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1b1330">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="{TITLE}">
<link rel="canonical" href="{URL}">
<link rel="icon" type="image/png" href="icon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="manifest.webmanifest">'''

code = '\n'.join((HERE / 'src' / f'{f}.js').read_text('utf8').rstrip() for f in ORDER)
assert '</script' not in code
html = (HERE / 'src' / 'shell.html').read_text('utf8')
html, n = re.subn(r'<meta name="claude:search"[^>]*>', lambda _: HEAD, html)
assert n == 1 and html.count('/*CODE*/') == 1
(HERE / 'index.html').write_text(html.replace('/*CODE*/', code), 'utf8')
print('index.html', len((HERE / 'index.html').read_bytes()), 'bytes')
