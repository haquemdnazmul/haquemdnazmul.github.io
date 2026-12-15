"""Make app.html for the ESP32 simulator from the real Smart Home app.

    python make_app.py <path to esp32-smart-home/index.html>

The app is copied unchanged except for two lines: when it runs inside the simulator page
(window.parent.ESP32_SIM exists) it treats itself as the page served by the ESP32 and sends its
commands to the simulated firmware instead of POST /api/cmd.
"""
import pathlib
import sys

src = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")
out = pathlib.Path(__file__).with_name("app.html")

PATCHES = [
    # the home-screen files live next to the real app, not here
    ('<link rel="manifest" href="manifest.webmanifest">\n', ''),
    ('<link rel="apple-touch-icon" href="apple-touch-icon.png">',
     '<link rel="apple-touch-icon" href="https://haquemdnazmul.github.io/esp32-smart-home/apple-touch-icon.png">'),
    (
        'const onDevicePage = location.protocol',
        '/* [simulator] use the simulated ESP32 when embedded in the simulator page */\n'
        'const SIM = (function () { try { return window.parent !== window && window.parent.ESP32_SIM || null; } catch (e) { return null; } })();\n'
        'const onDevicePage = !!SIM || location.protocol',
    ),
    (
        '    link = wifiLink();\n    try { await start(); return; }',
        '    link = SIM ? SIM.link() : wifiLink();\n    try { await start(); return; }',
    ),
]
for old, new in PATCHES:
    if src.count(old) != 1:
        sys.exit("patch target not found exactly once: " + old[:50])
    src = src.replace(old, new)

src = src.replace(
    "<head>",
    "<head>\n<!-- Copy of https://github.com/haquemdnazmul/esp32-smart-home/blob/main/index.html, "
    "made by esp32-simulator/make_app.py. Do not edit by hand. -->",
    1,
)
out.write_text(src, encoding="utf-8", newline="\n")
print("wrote", out)
