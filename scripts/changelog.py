import os,re,json,html,urllib.request
# Ganti nama repo di sini kalau berbeda
REPOS={'GoWithDME':'calvfinka/gowithdme','Jurnal Koneksi':'calvfinka/jurnal-koneksi','Smartphone Empire':'calvfinka/smartphone-empire1'}
def ambil(repo):
    h={'Accept':'application/vnd.github+json','User-Agent':'dme'}
    if os.getenv('TOKEN'): h['Authorization']='Bearer '+os.environ['TOKEN']
    r=urllib.request.Request(f'https://api.github.com/repos/{repo}/commits?per_page=100',headers=h)
    return json.load(urllib.request.urlopen(r,timeout=30))
try: data=json.load(open('changelog/data.json',encoding='utf-8'))
except FileNotFoundError: data={}
for nama,repo in REPOS.items():
    try:
        for c in ambil(repo):
            m=re.match(r'rilis:\s*(.+)',c['commit']['message'].split('\n')[0],re.I)
            if m: data[c['sha']]={'produk':nama,'teks':m.group(1),'tanggal':c['commit']['committer']['date'][:10]}
    except Exception as e: print(f'::warning::{repo}: {e}')
def halaman(tpl,path,judul,desc,kosong):
    s=open(tpl,encoding='utf-8').read()
    s=re.sub(r'<title>.*?</title>',f'<title>{judul} | DME Studio</title>',s)
    s=re.sub(r'((?:name="description"|property="og:description") content=")[^"]*',lambda m:m[1]+desc,s)
    s=re.sub(r'(property="og:title" content=")[^"]*',lambda m:m[1]+judul,s)
    s=re.sub(r'<script type="application/ld\+json">.*?</script>\n?','',s,flags=re.S)
    s=s.replace('/about/"',f'/changelog/"').replace(' aria-current="page"','')
    s=re.sub(r'<a([^>]*)href="(/id)?/changelog/"([^>]*)>(About|Tentang Kami)</a>',lambda m:f'<a{m[1]}href="{m[2] or ""}/about/"{m[3]}>{m[4]}</a>',s)
    isi=''.join(f'<h2>{d["tanggal"]} · {d["produk"]}</h2><p>{html.escape(d["teks"])}</p>' for d in sorted(data.values(),key=lambda d:d['tanggal'],reverse=True)[:50]) or f'<p>{kosong}</p>'
    main=f'<main class="lebar">\n<section class="kepala"><h1>{judul}</h1></section>\n<div class="isi">{isi}</div>\n</main>'
    s=re.sub(r'<main.*</main>',lambda m:main,s,flags=re.S)
    os.makedirs(path,exist_ok=True); open(path+'/index.html','w',encoding='utf-8').write(s)
halaman('about/index.html','changelog','Changelog','Latest updates to GoWithDME, Jurnal Koneksi and Smartphone Empire.','No updates yet.')
halaman('id/about/index.html','id/changelog','Kabar Terbaru','Update terbaru GoWithDME, Jurnal Koneksi, dan Smartphone Empire.','Belum ada update.')
json.dump(data,open('changelog/data.json','w',encoding='utf-8'),ensure_ascii=False,indent=1,sort_keys=True)
