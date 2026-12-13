#!/usr/bin/env python3
"""Wrap the built game as the public web page: usage wrap.py game.html head.html out.html https://site-url"""
import os, sys
game, head, out, url = sys.argv[1:5]
g = open(game, encoding='utf-8').read()
cut = g.index('<div id="app">')                       # before this: title, fonts and styles; after: the stage and scripts
ghead, gbody = g[:cut], g[cut:]
ghead = ghead.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', '')
h = open(head, encoding='utf-8').read().replace('__URL__', url.rstrip('/'))
page = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<style>body{margin:0}[hidden]{display:none!important}</style>\n'
        + h + ghead + '</head>\n<body>\n'
        '<div id="loading" role="status"><i></i>Loading Driftwind Isles…<small>The first visit takes a few seconds.</small></div>\n'
        '<noscript><p style="position:fixed;inset:0;z-index:60;margin:0;display:flex;align-items:center;justify-content:center;background:#081b2c;color:#fff6e0;font:800 18px system-ui,sans-serif;text-align:center;padding:24px">Driftwind Isles needs JavaScript turned on to play.</p></noscript>\n'
        + gbody +
        # the loading screen stays until the title screen exists; if it never does (very old browser), say so
        '<script>(function(){var l=document.getElementById("loading"),n=0,t=setInterval(function(){'
        'if(document.getElementById("bNew")){clearInterval(t);l.remove();}'
        'else if(++n===60){l.innerHTML="Driftwind Isles couldn\u2019t start in this browser.<small>Try a current version of Chrome, Safari, Edge or Firefox.</small>";}'
        '},150);})();</script>\n'
        '</body>\n</html>\n')
tmp = out + '.tmp'
open(tmp, 'w', encoding='utf-8').write(page)
os.replace(tmp, out)
print('wrote', out, len(page.encode('utf-8')), 'bytes')
