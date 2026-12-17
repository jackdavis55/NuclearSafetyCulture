"""Render a static, data-driven dashboard design reference, not a browser screenshot."""
from PIL import Image, ImageDraw, ImageFont
import json, math
from pathlib import Path
p=Path(__file__).resolve().parent
d=json.loads((p/'nuclear-safety-culture-demo-data.json').read_text())
W,H=1440,1024
S=2
im=Image.new('RGB',(W*S,H*S),'#F2F6F5'); g=ImageDraw.Draw(im)
fontdir=Path('/usr/share/fonts/truetype/artifacts/inter')
colors={'bg':'#F2F6F5','white':'#FFFFFF','ink':'#163630','muted':'#647B75','border':'#DCE7E3','teal':'#087E72','green':'#159B85','neutral':'#C7D7D1','amber':'#D79B60','amberdark':'#96511B','soft':'#E5F4EF','dark':'#0B2724','mint':'#92F2D8'}
def xy(v):return tuple(round(k*S) for k in v)
def c(s):return colors.get(s,s)
def rr(box,r=0,fill='white',outline=None,w=1):g.rounded_rectangle(xy(box),radius=r*S,fill=c(fill),outline=c(outline) if outline else None,width=w*S)
def rect(box,fill):g.rectangle(xy(box),fill=c(fill))
def line(points,fill='border',width=1):g.line([xy(q) for q in points],fill=c(fill),width=width*S,joint='curve')
def ellipse(box,fill=None,outline=None,w=1):g.ellipse(xy(box),fill=c(fill) if fill else None,outline=c(outline) if outline else None,width=w*S)
def text(x,y,t,size=14,weight=False,fill='ink',anchor='la'):
 f=ImageFont.truetype(str(fontdir/('Inter_700Bold.ttf' if weight else 'Inter_400Regular.ttf')),size*S)
 g.text(xy((x,y)),str(t),font=f,fill=c(fill),anchor=anchor)
def icon(x,y,kind,col='teal',size=18):
 def pt(a,b):return (x+a*size/24,y+b*size/24)
 def path(*p):line([pt(*a) for a in p],col,1)
 def circ(a,b,r):ellipse((*pt(a-r,b-r),*pt(a+r,b+r)),outline=col,w=1)
 def box(a,b,e,f,r=2):rr((*pt(a,b),*pt(e,f)),r,fill='#FFFFFF' if False else ( 'dark' if col=='#A8C9C0' else 'soft' if col=='teal' else '#FFF0DF' if col=='amberdark' else 'dark'),outline=col)
 if kind=='dashboard':
  for a,b,e,f in [(3,3,10,11),(14,3,21,7),(14,11,21,21),(3,15,10,21)]:path((a,b),(e,b),(e,f),(a,f),(a,b))
 elif kind=='home':path((2,11),(12,3),(22,11),(20,11),(20,21),(4,21),(4,11),(2,11));path((9,21),(9,14),(15,14),(15,21))
 elif kind=='shield':path((12,2),(20,5),(20,13),(18,17),(12,22),(6,17),(4,13),(4,5),(12,2));path((8,12),(11,15),(16,9))
 elif kind=='survey':path((7,4),(4,4),(4,22),(20,22),(20,4),(17,4));path((8,2),(16,2),(16,6),(8,6),(8,2));path((7,11),(10,14),(16,8));path((7,18),(17,18))
 elif kind=='mail':path((2,5),(22,5),(22,19),(2,19),(2,5),(12,12),(22,5))
 elif kind=='book':path((12,7),(6,4),(2,5),(2,20),(7,19),(12,22),(17,19),(22,20),(22,5),(18,4),(12,7),(12,22))
 elif kind=='users':circ(9,7,4);path((2,21),(2,17),(5,14),(13,14),(16,17),(16,21));path((17,4),(20,7),(17,10));path((19,14),(22,17),(22,21))
 elif kind=='alert':path((12,2),(23,21),(1,21),(12,2));path((12,8),(12,14));circ(12,17,0.5)
 elif kind=='check':circ(12,12,10);path((7,12),(11,16),(17,8))
 elif kind=='trend':path((2,18),(9,11),(13,15),(22,5));path((15,5),(22,5),(22,12))
 elif kind=='filter':path((3,5),(21,5));path((3,12),(21,12));path((3,19),(21,19));circ(8,5,2);circ(16,12,2);circ(10,19,2)
 elif kind=='calendar':path((3,5),(21,5),(21,21),(3,21),(3,5));path((3,10),(21,10));path((8,2),(8,7));path((16,2),(16,7))
 elif kind=='arrow':path((4,12),(20,12),(14,6));path((20,12),(14,18))
 elif kind=='find':path((3,3),(3,21),(22,21));path((6,16),(11,9),(16,13),(21,5))
 else:circ(12,12,10);path((12,10),(12,17));circ(12,6,.5)

def stat(indices):
 vals=[r['answers'][i] for r in d['responses'] for i in indices if r['answers'][i] is not None]; n=len(vals)
 return 100*sum(v>=4 for v in vals)/n,100*sum(v==3 for v in vals)/n,100*sum(v<=2 for v in vals)/n,n
scores=[stat(range(i*4,i*4+4)) for i in range(9)]
overall=stat(range(36))
def pc(v):return f'{v:.1f}%'
# sidebar, logo
rect((0,0,234,H),'dark')
rr((21,25,66,70),12,'#123F38','#4C9F8D')
# atom logo orbital paths
for a in [math.pi/4,-math.pi/4]:
 pts=[]
 for k in range(81):
  ang=2*math.pi*k/80; xx=6*math.cos(ang); yy=17*math.sin(ang)
  pts.append((43.5+xx*math.cos(a)-yy*math.sin(a),47.5+xx*math.sin(a)+yy*math.cos(a)))
 line(pts,'#6AE2C0',1)
ellipse((41,45,46,50),fill='#6AE2C0')
text(78,25,'Nuclear Safety',15,True,'white');text(78,42,'Culture',15,True,'white');text(78,59,'Assessment platform',10,False,'#A0C3BA')
text(26,108,'WORKSPACE',10,True,'#82A8A1')
navs=[('Overview','home'),('Culture dashboard','dashboard'),('Findings & AFIs','find'),('Assessment survey','survey'),('Invitations','mail'),('Methodology','book')]
for i,(n,ic) in enumerate(navs):
 y=132+i*45
 if i==1:
  rr((15,y-8,219,y+30),8,'#18453D');rr((15,y-8,19,y+30),2,'#4BD8B8')
 col='#92F2D8' if i==1 else '#A8C9C0'
 icon(30,y,ic,col,19);text(58,y+1,n,13,i==1,col)
rr((17,864,217,970),11,'#0F302C','#245048');icon(30,878,'shield','#A8C9C0',19);text(57,880,'Confidentiality',13,True,'#D8F4E9');text(30,904,'Group results only.',12,False,'#9BC4BA');text(30,922,'Small cohorts withheld.',12,False,'#9BC4BA');text(30,982,'Synthetic dataset  ·  v1.0',10,False,'#82A8A1')
# header
rect((234,0,W,62),'white');line([(234,62),(W,62)])
text(263,22,'Assessment workspace',13,False,'muted');text(421,22,'/',13,False,'muted');text(439,22,'Culture dashboard',13,True)
rr((1134,15,1399,47),16,'#ECF9F3','#BDE2D5');ellipse((1147,28,1155,36),fill='#33AA87');text(1164,23,'Synthetic demo · no real staff data',11,True,'#236958')
# main heading
X=262; XR=1412
text(X,88,'SAFETY CULTURE ASSESSMENT',11,True,'teal');text(X,106,'Safety culture dashboard',31,True)
text(X,148,'Explore workforce perceptions and patterns across teams, departments and demographics.',13,False,'muted')
rr((1199,93,XR,153),9,'white','border');icon(1215,112,'calendar','teal',20);text(1244,105,'Pulse 2026',13,True);text(1244,126,'02–30 Nov · Closed',11,False,'muted')
# filters
rr((X,183,XR,282),13,'white','border');icon(X+16,196,'filter','teal',18);text(X+43,195,'Demographic filters',13,True);text(XR-16,196,'Reset filters',12,True,'teal','ra')
names=['Department','Group','Team','Role','Age band','Gender','Nationality']
values=['All departments','All groups','All teams','All roles','All ages','All genders','All nationalities']
width=(XR-X-32-6*9)/7
for i,(n,v) in enumerate(zip(names,values)):
 x=X+16+i*(width+9);text(x,226,n,11,True,'muted');rr((x,244,x+width,272),6,'#F4F7F5' if i in [1,2] else 'white','border');text(x+8,251,v,11,False,'muted' if i in [1,2] else 'ink');line([(x+width-15,254),(x+width-11,258),(x+width-7,254)],'muted',1)
# KPI
gap=14; kw=(XR-X-3*gap)/4
cards=[('Completed responses','384','76.8% of 500 eligible staff','users'),('Favourable answers',pc(overall[0]),f'{overall[3]:,} applicable ratings','trend'),('Emerging strengths','3','Of 9 reporting dimensions','shield'),('Emerging concerns','2','Prioritise further enquiry','alert')]
for i,(name,val,foot,ic) in enumerate(cards):
 x=X+i*(kw+gap)
 rr((x,298,x+kw,417),13,'white','border');text(x+16,315,name,12,True,'muted')
 rr((x+kw-51,311,x+kw-17,345),9,'#FFF3E4' if i==3 else 'soft');icon(x+kw-43,319,ic,'amberdark' if i==3 else 'teal',18)
 text(x+16,345,val,30,True);text(x+16,392,foot,11,False,'muted')
# panels
L=X; P=492; B=L+P+15
rr((L,433,L+P,802),13,'white','border');rr((B,433,XR,802),13,'white','border')
text(L+18,451,'Culture profile',16,True);text(L+18,475,'Favourable answers by dimension',12,False,'muted')
rr((L+P-82,451,L+P-17,476),5,'#EEF5F2');text(L+P-49,458,'0–100%',10,True,'muted','ma')
text(B+18,451,'Response distribution',16,True);text(B+18,475,'Likert responses aggregated by dimension',12,False,'muted')
rr((XR-88,451,XR-18,476),5,'#EEF5F2');text(XR-53,458,'36 items',10,True,'muted','ma')
cx=L+P/2;cy=633;R=104
def rp(i,val=100):
 a=-math.pi/2+i*2*math.pi/9;return (cx+R*val/100*math.cos(a),cy+R*val/100*math.sin(a))
for v in [100,75,50,25]:
 pts=[rp(i,v) for i in range(9)]
 if v==100:g.polygon([xy(t) for t in pts],fill='#F9FBFA')
 line(pts+[pts[0]],'#D7E7E0',1)
for i,dom in enumerate(d['domains']):
 a=rp(i);line([(cx,cy),a],'#D7E7E0');x,y=rp(i,116)
 text(x,y,dom['short'],11,True,'#4E6E65','mm' if abs(x-cx)<10 else ('rm' if x<cx else 'lm'))
for v in [25,50,75,100]:text(cx+5,cy-R*v/100+5,str(v),8,False,'#819991')
pts=[rp(i,s[0]) for i,s in enumerate(scores)];g.polygon([xy(q) for q in pts],fill='#C6EDE3');line(pts+[pts[0]],'teal',2)
for x,y in pts:ellipse((x-3.5,y-3.5,x+3.5,y+3.5),fill='teal',outline='white')
line([(L+94,782),(L+114,782)],'teal',3);text(L+120,775,'Selected cohort',11,False,'muted');line([(L+263,782),(L+283,782)],'#81A599',2);text(L+290,775,'All respondents',11,False,'muted')
# bar
barstart=B+208;barend=XR-68; BW=barend-barstart
for i,(dom,(F,N,U,valid)) in enumerate(zip(d['domains'],scores)):
 y=507+i*25
 text(B+18,y,dom['name'],12,False)
 rr((barstart,y+3,barend,y+15),3,'#EDF3F1')
 start=barstart
 for val,col in [(F,'green'),(N,'neutral'),(U,'amber')]:
  end=start+BW*val/100;rect((start,y+3,end,y+15),col);start=end
 text(XR-17,y,pc(F),12,True,'ink','ra')
for v in [0,50,100]:text(barstart+BW*v/100,739,f'{v}%',10,False,'muted','ma')
for xx,lab,col in [(B+92,'Favourable','green'),(B+234,'Neutral','neutral'),(B+351,'Unfavourable','amber')]:
 rr((xx,766,xx+10,776),2,col);text(xx+15,764,lab,11,False,'muted')
# signals
text(X,820,'Emerging priorities',18,True);text(XR-10,826,'View all findings  →',12,True,'teal','ra')
sw=(XR-X-2*14)/3
for j,(i,cat,desc) in enumerate([(1,'Strength','Share effective ownership and follow-through.'),(8,'Concern','Explore barriers to raising safety concerns.'),(6,'Candidate AFI','Review how lessons become everyday practice.')]):
 xx=X+j*(sw+14)
 rr((xx,852,xx+sw,977),13,'white','border')
 cc='#96511B' if cat=='Concern' else '#217960' if cat=='Strength' else '#477369'
 bg='#FFF0DF' if cat=='Concern' else '#E6F5EE' if cat=='Strength' else '#EAF3F0'
 rr((xx+14,864,xx+14+(115 if j==2 else 85),886),5,bg);icon(xx+20,868,'alert' if j==1 else 'check' if j==0 else 'trend',cc,13);text(xx+39,868,cat,10,True,cc)
 text(xx+14,894,d['domains'][i]['name'],15,True);text(xx+14,917,pc(scores[i][0]),24,True);text(xx+114,926,'favourable · 384 respondents',10,False,'muted')
 text(xx+14,954,desc,11,False,'muted')
icon(X,993,'shield','teal',14);text(X+20,993,'Perception survey  ·  Exploratory thresholds  ·  Not a regulatory assessment',10,False,'muted')
im.resize((W,H),Image.Resampling.LANCZOS).save(p/'nuclear-safety-culture-dashboard.png')
