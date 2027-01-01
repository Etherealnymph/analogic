"""Build the reading section and home page only. Run python -B portal/handbook.py."""
import hashlib
import json
import re
import stat
from dataclasses import dataclass
from private_paths import PRIVATE_DIRS
from pathlib import Path
from html import escape
from urllib.parse import quote, unquote, urlsplit
from bs4 import BeautifulSoup
from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parents[1]
PREFIX = 'docs/模拟IC成长手册/'
BOOK = ROOT / PREFIX
LAYOUT = BOOK / '排版'
LAB = '模拟IC大二实战/从两码之差开始学模拟IC.html'
MD = MarkdownIt('commonmark', {'html': False}).enable('table')
# Keep the original shared URLs. New manuscripts do not need a registry entry.
LEGACY = {
    '给想做模拟芯片设计的本科生——行业、能力、薪水、发展与爱情.md':'index',
    '普通家庭的大二学生，怎样面对AI、金钱与人生选择.md':'life',
    '潜台词与暗语——五种场合的判断与应对.md':'dialogue',
    '普通家庭出发的十年人生规划（2027—2036）.md':'years',
    '实验选读.md':'experiments',
}
SHORT = dict(zip((f'{i:02d}' for i in range(1,12)),(
    '方向选择','本科课程','十二周两级运放','读研与选组','三地校招','薪资对照',
    '面试 36 题','劳动合同','谈薪','转岗','大学初恋与相处')))
SHORT.update(life='AI 与家庭开支',dialogue='沟通情景 200 例',years='十年规划')
EXCLUDED = PRIVATE_DIRS | {'排版','草稿','备份','drafts','backup','node_modules','__pycache__'}
LOCAL = {BOOK/'模拟IC本科生指南/修订前原稿.txt',BOOK/'模拟IC大二实战/sar_review.py'}
GROUPS = ('总览','课程与设计','求职与入职','生活与选择','延伸阅读','实验室')


@dataclass(frozen=True)
class Chapter:
    slug: str
    path: Path
    title: str
    text: str
    group: int

    @property
    def url(self):
        return self.slug+'.html'


def manuscripts(directory=None):
    directory = BOOK if directory is None else directory
    if directory.resolve()!=directory:
        return
    for p in sorted(directory.iterdir(),key=lambda p:p.name.casefold()):
        if p.name.startswith(('.','_','~')) or p.name.casefold() in EXCLUDED:
            continue
        attrs=p.lstat()
        if (p.is_symlink() or getattr(attrs,'st_file_attributes',0)&stat.FILE_ATTRIBUTE_REPARSE_POINT
                or getattr(attrs,'st_file_attributes',0)&stat.FILE_ATTRIBUTE_HIDDEN):
            continue
        if p.is_dir():
            yield from manuscripts(p)
        elif (p.suffix.casefold()=='.md' and p.stem.casefold() not in ('readme','agents','skill')
              and p.is_file() and not re.search(r'(?:\.draft|\.bak|\.private)$',p.stem,re.I)):
            yield p


def read(path):
    if path.resolve() != path:
        raise ValueError(path)
    return path.read_text(encoding='utf-8-sig')


def discover():
    import hub
    chapters=[]
    seen=set()
    for p in manuscripts():
        rel=p.relative_to(BOOK).as_posix()
        try:
            text=read(p).lstrip()
        except UnicodeDecodeError:
            print('Skipped non-UTF-8 manuscript:',rel,flush=True)
            continue
        if not text or hub.PRIVATE.search(text) or hub.PRIVATE.search(rel):
            print('Skipped empty or potentially private manuscript:',rel,flush=True)
            continue
        front=re.match(r'^---[ \t]*\n(.*?)\n---[ \t]*\n',text,re.S)
        if front:
            if re.search(r'^(draft|private):\s*(true|yes|1)\s*$',front[1],re.M|re.I):
                continue
            text=text[front.end():].lstrip()
        if not text:
            continue
        slug=LEGACY.get(rel)
        order=(0,0)
        if p.parent==BOOK/'模拟IC本科生指南':
            number=re.match(r'^(\d{1,4})[-_.、\s]',p.stem)
            if number:
                slug=f'{int(number[1]):02d}'
        if slug and slug in seen:
            slug=None
        if slug is None:
            stem=re.sub(r'[^\w\u3400-\u9fff—-]+','-',p.stem).strip('-')[:48] or 'note'
            slug='read-'+stem
            if p.parent!=BOOK or stem!=p.stem or slug.casefold() in seen:
                slug+='-'+hashlib.sha256(rel.encode('utf8')).hexdigest()[:10]
        if slug.casefold() in seen:
            raise ValueError('Duplicate article URL: '+rel)
        seen.add(slug.casefold())
        if slug.isdigit():
            n=int(slug)
            group=1 if n<=4 else 2 if n<=10 else 3
            order=(0,n)
        elif slug in ('life','dialogue','years'):
            group=3
            order=(1,('life','dialogue','years').index(slug))
        elif slug=='index':
            group=0
        elif slug=='experiments':
            group=5
        else:
            group=4
        match=re.match(r'^#\s+([^\n]+)',text)
        if not match:
            text='# '+escape(p.stem)+'\n\n'+text
        title=BeautifulSoup(MD.render(text.splitlines()[0]),'html.parser').get_text(strip=True)
        chapters.append(((group,order,rel.casefold()),Chapter(slug,p,title,text,group)))
    if 'index' not in seen:
        raise ValueError('Missing handbook introduction')
    return [c for _,c in sorted(chapters,key=lambda item:item[0])]


def home_links(chapters):
    blocks=[]
    for i in range(1,5):
        links=[f'<a href="{PREFIX}{c.url}">{escape(SHORT.get(c.slug,c.title))}</a>'
               for c in chapters if c.group==i]
        if links:
            blocks.append(f'<div><h3>{GROUPS[i]}</h3>{"".join(links)}</div>')
    return '\n'.join(blocks)


def add_directory(page, chapters):
    existing={a['href'].split('#')[0] for a in page.select('a[href]')}
    missing=[c for c in chapters if c.group and c.url not in existing]
    if not missing:
        return
    section=page.new_tag('div',attrs={'class':'additions'})
    heading=page.new_tag('h3')
    heading.string='2.1 延伸阅读'
    section.append(heading)
    listing=page.new_tag('ul')
    for c in missing:
        li=page.new_tag('li')
        a=page.new_tag('a',href=c.url)
        a.string=c.title
        li.append(a)
        listing.append(li)
    section.append(listing)
    headings=page.select('h2')
    if len(headings)>2:
        headings[2].insert_before(section)
    else:
        page.append(section)


def prepare(chapter, chapters, targets):
    slug,source,md=chapter.slug,chapter.path,chapter.text
    md = re.sub(r'^<a id="s[1-5]"></a>\s*$', '', md, flags=re.M)
    page = BeautifulSoup(MD.render(md),'html.parser')
    for p in page.find_all('p'):
        t = p.get_text(strip=True)
        if (slug in SHORT or slug in LEGACY.values()) and t.startswith(('总目录','返回本科生指南','十年规划原文','阅读路线','一、官场与公共事务')):
            p.decompose()
    if slug.isdigit():
        for rule in page.find_all('hr'):
            if not rule.find_next_sibling():
                rule.decompose()
    if slug in ('index','experiments','years'):
        byline=page.h1.find_next_sibling('p')
        if byline and (byline.get_text().startswith('写于') or '　·　' in byline.get_text()):
            byline['class']='byline'
    sections = []
    for i,h in enumerate(page.select('h2'),1):
        h['id'] = f's{i}'
        sections.append(f'<a href="#s{i}">{escape(h.get_text())}</a>')
        if slug=='years':
            alias = h.get_text().replace('、','')
            h.insert_before(page.new_tag('span', id=alias, attrs={'class':'anchor'}))
    fragment_ids={h.get_text(strip=True):h['id'] for h in page.select('h2')}
    for i,h in enumerate(page.select('h3'),1):
        label=h.get_text(strip=True)
        prefix=label.split(' ')[0]
        ident='p'+prefix.replace('.','-') if re.fullmatch(r'\d+\.\d+',prefix) else f'sub{i}'
        h['id']=ident if not page.find(id=ident) else f'sub{i}'
        fragment_ids[label]=h['id']
    for image in page.select('img'):
        image.replace_with(image.get('alt',''))
    for a in page.select('a[href]'):
        u = urlsplit(a['href'])
        if u.scheme in ('https','http'):
            a['rel']='noreferrer'
            continue
        if u.scheme or u.netloc:
            a.unwrap()
            continue
        if not u.path:
            name=unquote(u.fragment)
            if name in fragment_ids:
                a['href']='#'+fragment_ids[name]
            elif name and not page.find(id=name):
                a.unwrap()
            continue
        path=(source.parent/unquote(u.path)).resolve()
        fragment=('#'+u.fragment) if u.fragment else ''
        if path in targets:
            if u.fragment:
                target=next(c for c in chapters if c.path==path)
                for i,title in enumerate(re.findall(r'^##[ \t]+(.+)$',target.text,re.M),1):
                    alias=re.sub(r'[^\w\s-]','',title).strip().lower().replace(' ','-')
                    if unquote(u.fragment) in (title,alias):
                        fragment=f'#s{i}'
                        break
            a['href']=targets[path]+fragment
        elif path==BOOK/LAB:
            a['href']=LAB+fragment
        elif path in LOCAL or (slug=='experiments' and path.is_relative_to(ROOT/'pre-simulation')):
            from private_paths import private_pre_simulation, PRIVATE_DIRS
            rel=path.relative_to(ROOT)
            if private_pre_simulation(rel) or PRIVATE_DIRS.intersection(part.casefold() for part in rel.parts):
                raise ValueError(rel)
            if path not in LOCAL and path.suffix.lower() not in {'.pdf','.png','.html','.mp4'}:
                raise ValueError(path)
            if not path.is_file():
                raise FileNotFoundError(path)
            url=path.relative_to(BOOK).as_posix() if path in LOCAL else '../../'+rel.as_posix()
            a['data-disk']=url+fragment
            del a['href']
            if path.name=='sar_review.py':
                a['download']=''
            else:
                a.parent['class']='disk-actions'
                a.parent['hidden']=''
        else:
            # A draft or a file moved out of the collection is no longer a live link.
            a.unwrap()
    if slug=='index':
        add_directory(page,chapters)
    for table in page.select('table'):
        labels=[cell.get_text(strip=True) for cell in table.select('thead th')]
        for row in table.select('tbody tr'):
            for label,cell in zip(labels,row.select('td')):
                cell['data-label']=label
                content=page.new_tag('div',attrs={'class':'cell'})
                for part in list(cell.contents):
                    content.append(part.extract())
                cell.append(content)
        table['class']='wide' if len(labels)>=5 else 'normal'
        container=page.new_tag('div',attrs={'class':'table','tabindex':'0','role':'region','aria-label':'、'.join(labels)})
        table.wrap(container)
    for item in page.select('li'):
        if item.get_text().startswith('[ ] ') and item.contents[0].name is None:
            item.contents[0].replace_with(str(item.contents[0])[4:])
            label=page.new_tag('label')
            for child in list(item.contents):
                label.append(child.extract())
            label.insert(0,page.new_tag('input',type='checkbox'))
            item.append(label)
            item.parent['class']='tasks'
    if slug=='03':
        for strong in page.select('strong'):
            if strong.get_text()=='fu ≈ gm₁ / (2πCc)':
                formula=BeautifulSoup('<math aria-label="单位增益频率约等于输入级跨导除以二倍圆周率与补偿电容的乘积"><msub><mi>f</mi><mi>u</mi></msub><mo>≈</mo><mfrac><msub><mi>g</mi><mrow><mi>m</mi><mn>1</mn></mrow></msub><mrow><mn>2</mn><mi>π</mi><msub><mi>C</mi><mi>c</mi></msub></mrow></mfrac></math>','html.parser')
                strong.replace_with(formula)
    if slug=='dialogue':
        search=BeautifulSoup('<div class="lookup"><label for="lookup">查情景</label><input type="search" id="lookup" placeholder="编号或关键词，如 073、面试"><output id="matches" for="lookup" aria-live="polite">200 条</output></div>','html.parser')
        page.h2.insert_before(search)
    if slug=='experiments':
        page.h2.insert_before(BeautifulSoup('<p class="offline">从本机完整工程打开首页，可在各节末尾查看原始图表、仿真报告和视频。</p>','html.parser'))
    toc='<nav class="contents" aria-label="本篇小节">'+''.join(sections)+'</nav>'
    if len(sections)>10:
        toc=f'<details class="long-toc"><summary>本篇目录（{len(sections)} 节）</summary>{toc}</details>'
    after=page.select_one('.byline') or page.h1
    if sections:
        after.insert_after(BeautifulSoup(toc,'html.parser'))
    return str(page)


def build(put, chapters=None):
    chapters=discover() if chapters is None else chapters
    targets={chapter.path:chapter.url for chapter in chapters}
    speech=read(LAYOUT/'朗读.html.in')
    template=read(LAYOUT/'阅读页.html.in').replace('@voice',speech)
    for i,chapter in enumerate(chapters):
        slug=chapter.slug
        body=prepare(chapter,chapters,targets)
        nav=[]
        group=0
        for entry in chapters:
            if entry.group!=group:
                group=entry.group
                nav.append(f'<b>{GROUPS[group]}</b>')
            label='手册目录' if entry.slug=='index' else escape(entry.title)
            prefix=f'<small>{entry.slug}</small>' if entry.slug.isdigit() else ''
            active=' aria-current="page"' if entry==chapter else ''
            nav.append(f'<a href="{entry.url}"{active}>{prefix}{label}</a>')
        nav.append(f'<a href="{LAB}">SAR ADC 互动练习</a>')
        def adjacent(index,side):
            other=chapters[index]
            label=escape(other.title) if other.slug!='index' else '手册目录'
            return f'<a href="{other.url}"><small>{side}</small>{label}</a>'
        prev=adjacent(i-1,'上一篇') if i else f'<a href="{LAB}"><small>互动练习</small>逐位判决</a>'
        nxt=adjacent((i+1)%len(chapters),'下一篇' if i+1<len(chapters) else '返回')
        slots={'title':escape(chapter.title),'body':body,'nav':''.join(nav),'prev':prev,'next':nxt,
               'source':escape(quote(chapter.path.relative_to(BOOK).as_posix(),safe='/')),'slug':slug}
        html=re.sub(r'@(title|body|nav|prev|next|source|slug)\b',lambda m:slots[m[1]],template)
        put(PREFIX+chapter.url,html)
    revision=hashlib.sha256()
    for chapter in chapters:
        revision.update((chapter.slug+'\0'+chapter.title+'\0'+chapter.text+'\0').encode('utf8'))
    live=read(LAYOUT/'live.js.in').replace('@revision',revision.hexdigest()[:20])
    put(PREFIX+'live.js',live)
    for name in ('reader.css','reader.js','shelf.css','speech.css','speech.js'):
        put(PREFIX+name,read(LAYOUT/(name+'.in')))
    put(PREFIX+LAB,read(LAYOUT/'实战.html.in').replace('@voice',speech))
    return chapters


def generate():
    """Refresh only the handbook and its shelf, keeping the rest of the site untouched."""
    import hub, publication
    files={}
    def collect(name,data):
        files[name]=data.encode('utf8') if isinstance(data,str) else data
    chapters=build(collect)
    home=hub.template('index').replace('@handbook',home_links(chapters))
    collect('index.html',hub.page('index',home,'AnalogIC · 观澜模拟集成电路',('projects','home')))
    old=json.loads(publication.MANIFEST.read_text(encoding='utf8'))
    retired={name for name in old if name.startswith(PREFIX) and name not in files}
    if not retired and all((ROOT/k).is_file() and old.get(k)==publication.digest(v)
                           and publication.digest((ROOT/k).read_bytes())==old[k] for k,v in files.items()):
        return False
    index=read(ROOT/'portal/public-catalog.js').split('=',1)[1].strip().rstrip(';')
    publication.save(files,json.loads(index)['info'],refresh_prefix=PREFIX)
    # Retain the last generated page for recovery. Never move edited output or Markdown.
    for name in retired:
        path=ROOT/name
        if (path.parent!=BOOK or path.suffix!='.html' or path.resolve()!=path
                or not path.is_file() or publication.digest(path.read_bytes())!=old[name]):
            continue
        dest=ROOT/'.cache/handbook'/old[name]/path.name
        if dest.resolve()!=dest:
            continue
        dest.parent.mkdir(exist_ok=True,parents=True)
        if dest.exists():
            import time
            dest=dest.with_suffix(f'.{time.time_ns()}.html')
        path.replace(dest)
    return True


def snapshot():
    # Files produced by this build are never considered inputs.
    inputs=[*manuscripts(),*LAYOUT.glob('*.in'),ROOT/'portal/templates/hub/index.html']
    return tuple((p,st.st_mtime_ns,st.st_size) for p in inputs for st in [p.stat()])


def start_monitor(reload_manifest):
    """Refresh at launch, then on stable saves while the local preview is running."""
    import subprocess
    import sys
    import threading
    import time

    def refresh():
        changed=generate()
        reload_manifest()
        return changed

    def monitor(previous,reindex):
        indexer=None
        while True:
            try:
                if reindex and (indexer is None or indexer.poll() is not None):
                    indexer=subprocess.Popen([sys.executable,'-B',str(ROOT/'portal/build.py')],cwd=ROOT)
                    reindex=False
                time.sleep(1)
                current=snapshot()
                if current==previous:
                    continue
                time.sleep(.6)
                if current!=snapshot():
                    continue
                if refresh():
                    reindex=True
                previous=current
            except Exception as exc:
                print('手册更新未完成，稍后重试。',exc,flush=True)
                time.sleep(5)

    previous=None
    changed=False
    try:
        current=snapshot()
        changed=refresh()
        previous=current
    except Exception as exc:
        print('保留上一版手册。',exc,flush=True)
    threading.Thread(target=monitor,args=(previous,changed),name='handbook',daemon=True).start()


if __name__=='__main__':
    generate()
