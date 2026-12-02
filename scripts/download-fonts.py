import re
import os
import urllib.request

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/125.0 Safari/537.36"
)
URL = (
    "https://fonts.googleapis.com/css2"
    "?family=Space+Grotesk:wght@400;500;600;700"
    "&family=Inter:wght@400;500;600&display=swap"
)

req = urllib.request.Request(URL, headers={"User-Agent": UA})
css = urllib.request.urlopen(req).read().decode()

os.makedirs("public/fonts", exist_ok=True)

blocks = re.findall(r"/\*\s*([\w-]+)\s*\*/\s*@font-face\s*\{(.*?)\}", css, re.S)
for subset, body in blocks:
    if subset != "latin":
        continue
    fam = re.search(r"font-family:\s*'([^']+)'", body).group(1)
    weight = re.search(r"font-weight:\s*(\d+)", body).group(1)
    src = re.search(r"url\((https://[^)]+\.woff2)\)", body).group(1)
    slug = fam.lower().replace(" ", "-")
    fname = f"{slug}-{weight}.woff2"
    urllib.request.urlretrieve(src, os.path.join("public/fonts", fname))
    print(fname)
