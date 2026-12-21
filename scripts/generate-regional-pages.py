from pathlib import Path
import re,json,sys

repo=Path(__file__).resolve().parent.parent
root=(repo/"index.html").read_text()
data=json.loads((repo/"docs/seo/regional-content.json").read_text())
check="--check" in sys.argv

assert set(data) == set("my sg id th ph vn hk tw kr jp".split())
assert "<base " not in root

for market,d in data.items():
    s=root
    for pattern,replacement in [
        (r'<title>.*?</title>',d["title"]),
        (r'<meta name="description"[^>]*>',d["description"]),
        (r'<link rel="canonical"[^>]*>',d["canonical"])
    ]:
        s,n=re.subn(pattern,lambda _:replacement,s,count=1,flags=re.S)
        assert n==1,(market,pattern)

    s=re.sub(
        r'<meta property="og:title"[^>]*>',
        lambda _:d["title"].replace("<title>",'<meta property="og:title" content="').replace("</title>",'">'),
        s,count=1
    )
    s=re.sub(
        r'<meta property="og:description"[^>]*>',
        lambda _:d["description"].replace('name="description"','property="og:description"'),
        s,count=1
    )
    s=re.sub(
        r'<meta property="og:url"[^>]*>',
        f'<meta property="og:url" content="https://retireasia.ownmypace.com/markets/{market}/">',
        s,count=1
    )

    s=re.sub(r'(<head[^>]*>)',r'\1<base href="/">',s,count=1)
    s=s.replace("</head>",d["schema"]+"\n</head>",1)
    s=s.replace("</body>",d["guide"]+"\n</body>",1)
    s=re.sub(
        r'href="#([^"]*)"',
        lambda m:f'href="/markets/{market}/#{m.group(1)}"',
        s
    )

    p=repo/f"markets/{market}/index.html"

    if check:
        assert p.read_text()==s,f"Regional page out of sync: {market}"
    else:
        p.write_text(s)

    print("PASS:",market,"synchronised")

print("PASS: All ten regional pages")
