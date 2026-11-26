"""Export the Innovator 5.0 stakeholder / Double Diamond infographic."""
from pathlib import Path
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Polygon, FancyArrowPatch, Circle

OUT = Path(__file__).resolve().parents[1] / 'assets' / 'images'
OUT.mkdir(parents=True, exist_ok=True)
W, H = 2950, 1560
RED, DARK, GRAY, LINE = '#c62828', '#151515', '#55555e', '#dedee3'
plt.rcParams.update({'font.family': 'DejaVu Sans', 'svg.fonttype': 'none', 'pdf.fonttype': 42})
fig = plt.figure(figsize=(29.5, 15.6), dpi=100, facecolor='white')
ax = fig.add_axes([0, 0, 1, 1], xlim=(0, W), ylim=(H, 0))
ax.set_axis_off()

def tx(x):
    # Give the research stages extra space without squeezing either side panel.
    if x <= 600:
        return x
    if x <= 1770:
        return 600 + (x - 600) * 1.3
    return x + 351

width_limits = []
def text(x, y, value, size=19, weight='normal', color=DARK, ha='left', va='top', linespacing=1.4, maxwidth=None):
    label = ax.text(tx(x), y, value, fontsize=size, fontweight=weight, color=color,
                    ha=ha, va=va, linespacing=linespacing)
    if maxwidth:
        width_limits.append((label, maxwidth))
    return label

def box(x, y, w, h, fill='white', edge=LINE, radius=22, lw=1.7):
    p = FancyBboxPatch((tx(x), y), tx(x+w)-tx(x), h, boxstyle=f'round,pad=0,rounding_size={radius}',
                       facecolor=fill, edgecolor=edge, linewidth=lw)
    ax.add_patch(p)
    return p

def line(points, color=LINE, lw=2):
    ax.plot(*zip(*[(tx(x),y) for x,y in points]), color=color, lw=lw, solid_capstyle='round')

def arrow(start, end, color=RED, lw=2.8):
    start, end = (tx(start[0]),start[1]), (tx(end[0]),end[1])
    ax.add_patch(FancyArrowPatch(start, end, arrowstyle='-|>', mutation_scale=23,
                                color=color, linewidth=lw, shrinkA=0, shrinkB=0))

def bullet(x, y, label, size=21):
    ax.add_patch(Circle((tx(x+5), y+15), 4, color=RED))
    text(x+24, y, label, size)

def icon(x, y, kind):
    """Small consistent line icons; paths remain editable in the SVG."""
    c, lw = RED, 2.5
    if kind == 'people':
        for dx, dy in [(0, 8), (22, 0), (44, 8)]:
            ax.add_patch(Circle((x+dx+8, y+dy+8), 7, fill=False, edgecolor=c, lw=lw))
            line([(x+dx-2, y+dy+34), (x+dx+1, y+dy+23), (x+dx+15, y+dy+23), (x+dx+18, y+dy+34)], c, lw)
    elif kind == 'student':
        ax.add_patch(Polygon([(x-3,y+10),(x+25,y-2),(x+53,y+10),(x+25,y+22)], closed=True, fill=False, edgecolor=c, lw=lw))
        line([(x+8,y+17),(x+8,y+29),(x+25,y+35),(x+42,y+29),(x+42,y+17)], c, lw)
        line([(x+53,y+10),(x+53,y+32)], c, lw)
    elif kind == 'civic':
        ax.add_patch(Polygon([(x,y+10),(x+25,y-4),(x+50,y+10)], closed=True, fill=False, edgecolor=c, lw=lw))
        for dx in (7,25,43): line([(x+dx,y+16),(x+dx,y+37)], c, lw)
        line([(x-2,y+43),(x+52,y+43)], c, lw)
    elif kind == 'company':
        line([(x,y+42),(x,y+6),(x+30,y+6),(x+30,y+42),(x+52,y+42),(x+52,y+20),(x+30,y+20)], c, lw)
        for dx,dy in [(8,15),(21,15),(8,28),(21,28),(40,29)]:
            line([(x+dx,y+dy),(x+dx+3,y+dy)], c, lw)
    elif kind == 'planet':
        ax.add_patch(Circle((x+25,y+21), 23, fill=False, edgecolor=c, lw=lw))
        line([(x+2,y+21),(x+48,y+21)], c, lw)
        line([(x+25,y-2),(x+15,y+10),(x+15,y+32),(x+25,y+44)], c, lw)
        line([(x+25,y-2),(x+35,y+10),(x+35,y+32),(x+25,y+44)], c, lw)

# Title and four-domain foundation.
text(64, 48, 'INNOVATOR 5.0', 44, 'bold')
text(66, 128, 'People-centric & sustainable AI and robotics', 27)
text(67, 180, 'Research & Innovation Program', 18, color=GRAY)
text(2536, 180, 'Science  ·  Engineering  ·  Design  ·  Responsibility', 18, color=GRAY, ha='right')
line([(64, 231), (2536, 231)], LINE, 1.6)
text(64, 266, 'SOCIETY & STAKEHOLDERS', 19, 'bold')
text(1185, 266, 'THE DOUBLE DIAMOND', 19, 'bold', ha='center')
text(1850, 266, 'RESPONSIBLE OUTCOMES', 19, 'bold')

# People, institutions and the planet all inform the research question.
stakeholders = [
    ('Society & communities', 'Including marginalised voices', 'people'),
    ('Students & researchers', 'Learning, agency & leadership', 'student'),
    ('Universities & government', 'Knowledge, policy & public value', 'civic'),
    ('Companies & practitioners', 'Responsible industry collaboration', 'company'),
    ('Planet & future generations', 'Ecological limits & long-term impacts', 'planet'),
]
for i, (title, sub, kind) in enumerate(stakeholders):
    y = 330 + 160*i
    box(64, y, 470, 130)
    icon(88, y+40, kind)
    text(162, y+30, title, 17, 'bold', maxwidth=348)
    text(162, y+75, sub, 14.3, color=GRAY, maxwidth=348)
    line([(534,y+65),(558,y+65)], '#c9c9cf', 1.9)
line([(558,395),(558,1035)], '#c9c9cf', 1.9)
arrow((558,680),(600,680))

# Co-creation extends across both diamonds.
box(600, 315, 1170, 88, '#fff4f3', '#edc4c2', radius=18)
text(1185, 326, 'Human–AI Co-Creation', 25, 'bold', ha='center')
text(1185, 368, 'AI literacy  ·  Critical judgment  ·  Human accountability', 16.5, color=GRAY, ha='center')

polygons = [
    ([(600,680),(892.5,430),(892.5,930)], '#fff3f1'),
    ([(892.5,430),(1185,680),(892.5,930)], '#f9dcda'),
    ([(1185,680),(1477.5,430),(1477.5,930)], '#f9dcda'),
    ([(1477.5,430),(1770,680),(1477.5,930)], '#fff3f1'),
]
for points, fill in polygons:
    ax.add_patch(Polygon([(tx(x),y) for x,y in points], closed=True, facecolor=fill, edgecolor=RED, linewidth=2.2, joinstyle='round'))
stages = [
    (795, 'Discover', 'Evidence review\nSocial needs\nStakeholder voices'),
    (990, 'Define', 'Frame the need\nMap assumptions\nResearch questions'),
    (1380, 'Develop', 'Explore alternatives\nSketch & prototype\nHuman–AI co-creation'),
    (1575, 'Evaluate', 'Test & compare\nAssess human benefit\nCheck planetary costs'),
]
for x, label, methods in stages:
    text(x, 612, label, 23, 'bold', ha='center')
    text(x, 671, methods, 14.5, ha='center', linespacing=1.55, maxwidth=225)
text(892, 951, 'Understand the right problem', 16, color=GRAY, ha='center')
text(1478, 951, 'Develop responsible responses', 16, color=GRAY, ha='center')

box(600, 996, 1170, 90, '#c62828', RED, radius=18)
text(1185, 1006, 'Inclusion  ·  Engagement  ·  Empowerment', 24, 'bold', 'white', ha='center')
text(1185, 1050, 'Stakeholder engagement  ·  Participatory design  ·  Shared agency', 16, color='white', ha='center')

# Reflection methods are distinct from research outputs.
box(600, 1120, 1170, 320)
text(635, 1150, 'Reflexive Anticipation', 26, 'bold')
text(635, 1198, 'Reflect on assumptions and anticipate hidden costs.', 17, color=GRAY)
for x,y,label in [(635,1250,'PESTELE'),(635,1302,'Assumption mapping'),(635,1354,'SWOT analysis'),
                  (1195,1250,'Focus groups'),(1195,1302,'Future wheels')]:
    bullet(x, y, label, 20)

# Responsible outcomes and visible contributions to the student's CV.
box(1850, 330, 686, 520)
text(1885, 366, 'Responsible Action', 27, 'bold')
for i,label in enumerate(['Documentation','Research dissemination','Design guidelines','Policies','Open-source software','Research articles']):
    bullet(1886, 430+55*i, label, 21)
text(1886, 791, 'For society, communities and the planet.', 16, color=GRAY)
arrow((1770,680),(1850,680))
line([(1810,680),(1810,1125)], '#d8a2a0', 2)
arrow((1810,1125),(1850,1125))

box(1850, 885, 686, 555, '#fff8f7', '#edc4c2')
text(1885, 924, 'For the student’s CV', 27, 'bold')
for i,label in enumerate(['Research articles & credited authorship', 'Design competition entries',
                           'Demonstrable research & design skills', 'Leadership & responsible judgment',
                           'Academic networks & future study']):
    bullet(1886, 1000+68*i, label, 19.5)
text(1886, 1373, 'Visible contributions. Meaningful development.', 16, color=GRAY)

box(64, 1140, 470, 300)
text(94, 1174, 'People & planet first', 23, 'bold')
text(94, 1235, 'Human well-being\nInclusion and agency\nPlanetary boundaries\nShared societal value', 19, linespacing=1.6)

line([(64,1481),(2536,1481)], LINE, 1.6)
text(1273, 1503, 'From real social needs to responsible research, societal value and student development.', 21, ha='center')

# Check that no label is clipped by the export boundary.
fig.canvas.draw()
renderer = fig.canvas.get_renderer()
for label, limit in width_limits:
    bounds = label.get_window_extent(renderer)
    if bounds.width > limit:
        label.set_fontsize(label.get_fontsize() * limit / bounds.width * .98)
fig.canvas.draw()
for label in ax.texts:
    bounds = label.get_window_extent(renderer)
    if bounds.x0 < 0 or bounds.y0 < 0 or bounds.x1 > W or bounds.y1 > H:
        raise ValueError(f'Text outside canvas: {label.get_text()}')

stem = OUT / 'innovator-5-people-planet-double-diamond'
fig.savefig(stem.with_suffix('.svg'), facecolor='white', metadata={'Title':'Innovator 5.0 — People-centric and sustainable research'})
fig.savefig(stem.with_suffix('.pdf'), facecolor='white', metadata={'Title':'Innovator 5.0 — People-centric and sustainable research'})
fig.savefig(stem.with_suffix('.png'), dpi=180, facecolor='white')
fig.savefig(stem.with_name(stem.name+'-preview').with_suffix('.png'), dpi=65, facecolor='white')
plt.close(fig)
for ext in ('png','svg','pdf'):
    p=stem.with_suffix('.'+ext)
    print(f'{p} ({p.stat().st_size:,} bytes)')
