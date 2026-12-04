"""Chapter 4 (Circular measure) content. Every number used on the page is asserted here before the JSON is written.
Exact values use Fraction (multiples of pi kept as rationals) and the math module for decimals; segment/sector areas are
also cross-checked by numerical integration. All questions are original to this project."""
import json,math,os
from fractions import Fraction as F
import numpy as np
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
pi=math.pi
def s3(x):return float('%.3g'%x)
def close(a,c,t=1e-9):return abs(a-c)<t
def arc(r,t):return r*t
def sector(r,t):return 0.5*r*r*t
def tri(r,t):return 0.5*r*r*math.sin(t)
def chord(r,t):return 2*r*math.sin(t/2)
def seg(r,t):return sector(r,t)-tri(r,t)
def seg_num(r,t,n=2000001):                    # independent: area of the cap beyond the line x = r cos(t/2)
    x0=r*math.cos(t/2);x=np.linspace(x0,r,n);y=2*np.sqrt(np.maximum(r*r-x*x,0));return float(np.trapezoid(y,x))
def sector_num(r,t,n=2000001):                 # independent: polar integration of the wedge
    u=np.linspace(0,t,n);return float(np.trapezoid(0.5*r*r+0*u,u))

# ---------- radian definition and conversion ----------
assert F(6,4)==F(3,2) and arc(4,1.5)==6 and 10/5==2
assert close(180/pi,57.29577951308232) and s3(180/pi)==57.3
assert F(150,180)==F(5,6) and F(225,180)==F(5,4)
assert F(120,180)==F(2,3) and F(7,6)*180==210 and s3(1.2*180/pi)==68.8 and close(1.2*180/pi,68.75493541569878)
assert F(40,180)==F(2,9) and s3(2*pi/9)==0.698
assert F(72,180)==F(2,5)
# ---------- arc length ----------
assert arc(8,0.75)==6 and F(5,6)*12==10 and s3(10*pi)==31.4
assert close(14/5,2.8) and close(9.6/1.2,8)
assert F(72,180)*10==4 and s3(4*pi)==12.6
# ---------- sector ----------
assert close(sector(6,1.4),25.2) and close(12+arc(6,1.4),20.4)
assert close(2*40/64,1.25)
assert close((30-12)/6,3) and close(sector(6,3),54)                         # perimeter 30, r=6 -> arc 18 -> theta 3
assert close(sector(6,1.4),(1.4/(2*pi))*pi*36)                              # fraction-of-circle check
# ---------- chords and segments ----------
r,t=10,pi/3
assert close(chord(r,t),10) and close(sector(r,t),50*pi/3) and close(tri(r,t),25*math.sqrt(3))
assert close(seg(r,t),50*pi/3-25*math.sqrt(3)) and s3(seg(r,t))==9.06 and s3(arc(r,t)+chord(r,t))==20.5
assert close(seg(r,t),seg_num(r,t),1e-6)
r,t=5,2
assert s3(chord(r,t))==8.41 and s3(seg(r,t))==13.6 and s3(arc(r,t)+chord(r,t))==18.4 and close(chord(5,2),10*math.sin(1))
assert close(seg(r,t),seg_num(r,t),1e-6)
th=2*math.asin(0.6)                                                           # chord 12 in a circle of radius 10
assert close(math.sin(th),0.96) and close(chord(10,th),12) and s3(th)==1.29 and s3(seg(10,th))==16.4 and s3(arc(10,th)+12)==24.9
assert close(seg(10,th),seg_num(10,th),1e-6)
assert close(seg(6,pi/2),9*pi-18) and s3(seg(6,pi/2))==10.3 and close(arc(6,pi/2)+chord(6,pi/2),3*pi+6*math.sqrt(2)) and s3(3*pi+6*math.sqrt(2))==17.9
# major segment: theta > pi, the triangle term is negative so the segment is bigger than the sector
r,t=4,4.0
assert math.sin(t)<0 and seg(r,t)>sector(r,t) and close(seg(r,t),seg_num(r,t),1e-5)
for r in (1,2.5,6,8):
    for d in range(10,360,10):
        tt=math.radians(d);assert close(seg(r,tt),seg_num(r,tt,200001),2e-4*max(1,r*r)),(r,d)
        assert close(sector(r,tt),sector_num(r,tt,1001),1e-9) and close(arc(r,tt),r*tt)
# small angle: segment ~ r^2 t^3 / 12 (enrichment remark on the page)
assert abs(seg(5,0.1)-25*0.1**3/12)/seg(5,0.1)<1e-3
# ---------- composite ----------
rr=6;tt=2*pi/3;AT=rr*math.tan(tt/2);assert close(AT,6*math.sqrt(3))
kite=2*0.5*rr*AT;assert close(kite,36*math.sqrt(3)) and close(sector(rr,tt),12*pi)
assert close(kite-sector(rr,tt),36*math.sqrt(3)-12*pi) and s3(36*math.sqrt(3)-12*pi)==24.7
assert close(2*AT+arc(rr,tt),12*math.sqrt(3)+4*pi) and s3(12*math.sqrt(3)+4*pi)==33.4
# triangle ABC, AB=AC=8, BC=6, sector centre A radius 8
cosT=(64+64-36)/(2*64);assert close(cosT,0.71875);T=math.acos(cosT);assert s3(T)==0.769
assert s3(arc(8,T))==6.15 and s3(sector(8,T))==24.6 and s3(tri(8,T))==22.2 and s3(seg(8,T))==2.35 and s3(arc(8,T)+6)==12.2
assert close(math.sin(T),math.sqrt(1-cosT**2)) and close(chord(8,T),6)
# worked chain: sector OAB r=10 angle 1.2, C on OB with AC perpendicular to OB
r,t=10,1.2;OC=r*math.cos(t);AC=r*math.sin(t)
assert s3(OC)==3.62 and s3(AC)==9.32 and close(0.5*OC*AC,25*math.sin(2*t)) and s3(0.5*OC*AC)==16.9
assert close(sector(r,t),60) and s3(60-0.5*OC*AC)==43.1 and s3(AC+(r-OC)+arc(r,t))==27.7
# ---------- exact worked set ----------
assert close(arc(6,pi/3),2*pi) and close(sector(6,pi/3),6*pi) and close(tri(6,pi/3),9*math.sqrt(3)) and close(seg(6,pi/3),6*pi-9*math.sqrt(3))
assert s3(6*pi-9*math.sqrt(3))==3.26 and s3(2*pi+6)==12.3
# ---------- calculator mode ----------
assert s3(math.sin(math.radians(1)))==0.0175 and s3(math.sin(1))==0.841 and s3(math.sin(math.radians(1.2)))==0.0209
assert s3(10*math.sin(math.radians(1.2)))==0.209 and s3(10*math.sin(1.2))==9.32

# ---------- MCQs ----------
_n=0
def mc(stem,opts,ans,why):
    global _n;_n+=1
    k=(_n*3+1)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    return dict(stem=stem,o=o,a=k,w=why,t="1.4")
assert 12/8==1.5 and 12*8==96
assert F(135,180)==F(3,4)
assert F(5,3)*180==300
assert s3(0.6*180/pi)==34.4 and s3(0.6*pi/180)==0.0105
assert close(arc(9,pi/3),3*pi) and close(sector(9,pi/3),27*pi/2)
assert close(sector(6,pi/4),9*pi/2) and close(arc(6,pi/4),3*pi/2)
assert close(2*5+arc(5,1.2),16) and close(sector(5,1.2),15) and close(arc(5,1.2),6)
assert close(2*24/16,3) and close(24/16,1.5)
assert close(15/2.5,6)
assert close(chord(8,pi/3),8)
assert close(seg(4,pi/2),4*pi-8) and close(sector(4,pi/2),4*pi)
assert close(2*10+14,34)
assert max([1,math.radians(50),pi/3,0.9])==pi/3 and math.degrees(pi/3)==60.00000000000001 or close(math.degrees(pi/3),60)
assert close(sector(10,pi/2),25*pi) and close(arc(10,pi/2),5*pi)
assert close(seg(2,pi),2*pi) and close(tri(2,pi),0,1e-12)
Q=[
mc(r"An arc of length 12 cm lies on a circle of radius 8 cm. What angle does it subtend at the centre?",[r"1.5 radians","96 radians",r"\(\dfrac23\) radians","4 radians"],0,r"\(\theta=\dfrac{s}{r}=\dfrac{12}{8}=1.5\) radians. The radian is the arc divided by the radius, so it is a pure number."),
mc(r"Express \(135^\circ\) in radians.",[r"\(\dfrac{3\pi}{4}\)",r"\(\dfrac{4\pi}{3}\)",r"\(\dfrac{3\pi}{2}\)",r"\(\dfrac{3}{4}\)"],0,r"\(135^\circ\) is \(\dfrac{135}{180}=\dfrac34\) of a half-turn, so \(\dfrac34\pi\). The answer \(\dfrac34\) forgets the \(\pi\)."),
mc(r"Express \(\dfrac{5\pi}{3}\) radians in degrees.",[r"\(300^\circ\)",r"\(150^\circ\)",r"\(600^\circ\)",r"\(108^\circ\)"],0,r"\(\dfrac{5\pi}{3}\times\dfrac{180}{\pi}=300\). The \(\pi\)'s cancel."),
mc(r"Express 0.6 radians in degrees, correct to 1 decimal place.",[r"\(34.4^\circ\)",r"\(0.6^\circ\)",r"\(108^\circ\)",r"\(0.0105^\circ\)"],0,r"\(0.6\times\dfrac{180}{\pi}=34.377\ldots\), so \(34.4^\circ\). To go from radians to degrees multiply by \(\dfrac{180}{\pi}\)."),
mc(r"A sector has radius 9 cm and angle \(\dfrac\pi3\) radians. What is the length of its arc?",[r"\(3\pi\) cm",r"\(\dfrac{27\pi}{2}\) cm",r"\(6\pi\) cm",r"\(3\pi^2\) cm"],0,r"\(s=r\theta=9\times\dfrac\pi3=3\pi\). The value \(\dfrac{27\pi}{2}\) is the sector <b>area</b>, not the arc."),
mc(r"A sector has radius 6 cm and angle \(\dfrac\pi4\) radians. What is its area?",[r"\(\dfrac{9\pi}{2}\) cm²",r"\(9\pi\) cm²",r"\(\dfrac{3\pi}{2}\) cm²",r"\(36\pi\) cm²"],0,r"\(A=\dfrac12r^2\theta=\dfrac12(36)\dfrac\pi4=\dfrac{9\pi}{2}\). Leaving out the \(\dfrac12\) gives \(9\pi\); \(\dfrac{3\pi}{2}\) is the arc length."),
mc(r"A sector has radius 5 cm and angle 1.2 radians. What is its perimeter?",["16 cm","6 cm","15 cm","11 cm"],0,r"Arc \(=5\times1.2=6\). The perimeter is the arc plus <b>two</b> radii: \(6+10=16\). The value 15 is the sector's area."),
mc(r"A sector has radius 4 cm and area 24 cm². What is its angle in radians?",["3","1.5","12","6"],0,r"\(24=\dfrac12(16)\theta=8\theta\), so \(\theta=3\)."),
mc(r"A sector has arc length 15 cm and angle 2.5 radians. What is its radius?",["6 cm","37.5 cm","7.5 cm","3 cm"],0,r"\(r=\dfrac{s}{\theta}=\dfrac{15}{2.5}=6\)."),
mc(r"A chord subtends an angle of \(\dfrac\pi3\) at the centre of a circle of radius 8 cm. What is the length of the chord?",["8 cm",r"\(\dfrac{8\pi}{3}\) cm","4 cm",r"\(4\sqrt3\) cm"],0,r"The chord is \(2r\sin\dfrac\theta2=16\sin\dfrac\pi6=8\). The two radii and the chord form an equilateral triangle. The value \(\dfrac{8\pi}{3}\) is the <b>arc</b>."),
mc(r"A circle has radius 4 cm. A chord subtends \(\dfrac\pi2\) at the centre. What is the area of the segment between the chord and the minor arc?",[r"\((4\pi-8)\) cm²",r"\((4\pi-16)\) cm²",r"\(4\pi\) cm²",r"\((8-4\pi)\) cm²"],0,r"Sector \(=\dfrac12(16)\dfrac\pi2=4\pi\). Triangle \(=\dfrac12(4)(4)=8\). Segment \(=\) sector \(-\) triangle \(=4\pi-8\)."),
mc(r"A student has the calculator in degree mode and types \(\sin 1\), meaning 1 radian. What is displayed, to 3 significant figures?",["0.0175","0.841","0.5","57.3"],0,r"In degree mode the calculator reads \(\sin1^\circ=0.0175\). In radian mode \(\sin1=0.841\). Check the mode before every radian calculation."),
mc(r"A sector has radius 10 cm and arc length 14 cm. What is its perimeter?",["34 cm","24 cm","14 cm","70 cm"],0,r"Perimeter \(=\) arc \(+2r=14+20=34\)."),
mc(r"Which of these angles is the largest?",[r"\(\dfrac\pi3\) radians","1 radian",r"\(50^\circ\)","0.9 radians"],0,r"\(\dfrac\pi3\) radians \(=60^\circ\). Also 1 radian \(\approx57.3^\circ\), \(0.9\) radians \(\approx51.6^\circ\), and \(50^\circ\) is given directly."),
mc(r"A sector has radius 10 cm and angle \(\dfrac\pi2\) radians. What is its area?",[r"\(25\pi\) cm²",r"\(50\pi\) cm²",r"\(5\pi\) cm²",r"\(100\pi\) cm²"],0,r"\(\dfrac12(100)\dfrac\pi2=25\pi\). This is a quarter of the full circle area \(100\pi\), which is a good size check."),
mc(r"A chord of a circle of radius 2 cm subtends an angle of \(\pi\) radians at the centre. What is the area of the segment on one side of this chord?",[r"\(2\pi\) cm²",r"\(4\pi\) cm²",r"\(\pi\) cm²",r"\(2\pi-2\) cm²"],0,r"The chord is a diameter, so the triangle has zero area. The segment is a semicircle: \(\dfrac12(4)(\pi)=2\pi\)."),
]

# ---------- structured questions ----------
assert close(arc(9,0.8),7.2) and close(sector(9,0.8),32.4) and close(18+7.2,25.2) and close(2*40.5/81,1.0)
def sqq(title,q,parts):return dict(ch="cm",title=title,q=q,parts=parts)
S=[
sqq("Arc, sector and perimeter",r"A sector of a circle has radius 9 cm and angle 0.8 radians.",[
 [r"Find the length of the arc.",2,r"\(s=r\theta=9\times0.8=7.2\) cm <b>(M1 A1)</b>."],
 [r"Find the area of the sector.",2,r"\(A=\dfrac12r^2\theta=\dfrac12(81)(0.8)=32.4\) cm² <b>(M1 A1)</b>."],
 [r"Find the perimeter of the sector.",2,r"Perimeter \(=2r+s=18+7.2=25.2\) cm <b>(M1 A1)</b>. The two straight edges are radii."],
 [r"A second sector has the same radius and an area of 40.5 cm². Find its angle.",2,r"\(40.5=\dfrac12(81)\theta\) <b>(M1)</b>, so \(\theta=1\) radian <b>(A1)</b>."]]),
sqq("A triangle and a sector",r"The triangle \(ABC\) has \(AB=AC=8\) cm and \(BC=6\) cm. A circular arc with centre \(A\) and radius 8 cm joins \(B\) to \(C\). Let \(\angle BAC=\theta\) radians.",[
 [r"Show that \(\theta=0.769\), correct to 3 significant figures.",3,r"\(\cos\theta=\dfrac{8^2+8^2-6^2}{2\times8\times8}\) <b>(M1)</b> \(=\dfrac{92}{128}=0.71875\) <b>(A1)</b>. \(\theta=\cos^{-1}(0.71875)=0.7688\ldots=0.769\) <b>(A1)</b>. The calculator must be in radian mode, and the unrounded value is kept for later parts."],
 [r"Find the length of the arc \(BC\).",2,r"\(s=8\times0.7688\ldots=6.15\) cm <b>(M1 A1)</b>."],
 [r"Find the area of triangle \(ABC\).",2,r"\(\dfrac12(8)(8)\sin\theta=32\times0.6953\ldots=22.2\) cm² <b>(M1 A1)</b>."],
 [r"Find the area of the region between the chord \(BC\) and the arc \(BC\).",3,r"Sector \(=\dfrac12(64)(0.7688\ldots)=24.6\) <b>(M1)</b>. Region \(=\) sector \(-\) triangle <b>(M1)</b> \(=24.60-22.25=2.35\) cm² <b>(A1)</b>."],
 [r"Find the perimeter of this region.",2,r"Arc \(+\) chord \(=6.15+6=12.2\) cm <b>(M1 A1)</b>. The straight edge is the chord \(BC\), not two radii."]]),
sqq("Exact values",r"The points \(A\) and \(B\) lie on a circle with centre \(O\) and radius 6 cm, with \(\angle AOB=\dfrac\pi3\) radians.",[
 [r"Find the exact length of the arc \(AB\).",1,r"\(6\times\dfrac\pi3=2\pi\) cm <b>(B1)</b>."],
 [r"Find the exact area of the sector \(OAB\).",2,r"\(\dfrac12(36)\dfrac\pi3=6\pi\) cm² <b>(M1 A1)</b>."],
 [r"Show that the area of triangle \(OAB\) is \(9\sqrt3\) cm².",2,r"\(\dfrac12(6)(6)\sin\dfrac\pi3=18\times\dfrac{\sqrt3}{2}\) <b>(M1)</b> \(=9\sqrt3\) <b>(A1)</b>. The answer is given, so show the substitution."],
 [r"Find the exact area of the segment between the chord \(AB\) and the arc \(AB\).",2,r"\(6\pi-9\sqrt3\) cm² <b>(M1 A1)</b>, which is about 3.26 cm²."],
 [r"Find the perimeter of this segment, giving your answer to 3 significant figures.",2,r"Triangle \(OAB\) is equilateral, so the chord is 6. Perimeter \(=2\pi+6=12.3\) cm <b>(M1 A1)</b>."]]),
sqq("Tangents and a sector",r"A circle has centre \(O\) and radius 6 cm. The points \(A\) and \(B\) are on the circle with \(\angle AOB=\dfrac{2\pi}{3}\) radians. The tangents at \(A\) and \(B\) meet at \(T\).",[
 [r"Show that \(AT=6\sqrt3\) cm.",3,r"\(\angle OAT=\dfrac\pi2\) because a tangent is perpendicular to the radius <b>(B1)</b>. \(\angle AOT=\dfrac12\cdot\dfrac{2\pi}{3}=\dfrac\pi3\) by symmetry <b>(B1)</b>. \(AT=6\tan\dfrac\pi3=6\sqrt3\) <b>(A1)</b>."],
 [r"Find the exact area of the quadrilateral \(OATB\).",2,r"Two right-angled triangles: \(2\times\dfrac12\times6\times6\sqrt3=36\sqrt3\) cm² <b>(M1 A1)</b>."],
 [r"Find the exact area of the region bounded by \(AT\), \(BT\) and the arc \(AB\).",3,r"Sector \(OAB=\dfrac12(36)\dfrac{2\pi}{3}=12\pi\) <b>(B1)</b>. Region \(=\) quadrilateral \(-\) sector <b>(M1)</b> \(=36\sqrt3-12\pi\) cm² <b>(A1)</b>, about 24.7 cm²."],
 [r"Find the exact perimeter of this region.",2,r"Arc \(AB=6\times\dfrac{2\pi}{3}=4\pi\) and \(AT+BT=12\sqrt3\), so perimeter \(=(12\sqrt3+4\pi)\) cm <b>(M1 A1)</b>, about 33.4 cm."]]),
sqq("A perpendicular from the arc",r"The sector \(OAB\) has centre \(O\), radius 10 cm and angle 1.2 radians. The point \(C\) is on \(OB\) such that \(AC\) is perpendicular to \(OB\).",[
 [r"Find the lengths \(OC\) and \(AC\).",3,r"Triangle \(OAC\) is right-angled at \(C\) <b>(B1)</b>. \(OC=10\cos1.2=3.62\) cm <b>(M1)</b>. \(AC=10\sin1.2=9.32\) cm <b>(A1)</b>. Radian mode."],
 [r"Find the area of triangle \(OAC\).",2,r"\(\dfrac12\times3.6236\times9.3204=16.9\) cm² <b>(M1 A1)</b>."],
 [r"Find the area of the region bounded by \(AC\), \(CB\) and the arc \(AB\).",2,r"Sector \(=\dfrac12(100)(1.2)=60\). Region \(=60-16.9=43.1\) cm² <b>(M1 A1)</b>."],
 [r"Find the perimeter of this region.",3,r"\(CB=10-3.6236=6.376\) <b>(B1)</b>. Arc \(AB=10\times1.2=12\) <b>(B1)</b>. Perimeter \(=9.320+6.376+12=27.7\) cm <b>(A1)</b>."]])
]
tot=[sum(p[1] for p in s['parts']) for s in S]
qb=json.load(open(b+'src/data/qbank.json'));qb['cm']=Q;json.dump(qb,open(b+'src/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/data/sq.json')) if x.get('ch')!='cm'];json.dump(sq+S,open(b+'src/data/sq.json','w'),indent=0,ensure_ascii=False)

# ---------- mistake detective cases (correct versions) ----------
assert close(arc(5,pi/3),5*pi/3) and s3(5*pi/3)==5.24 and 5*60==300
assert close(sector(4,1.5),12) and 16*1.5==24
assert close(arc(6,0.5),3) and close(12+3,15)
assert 90*180/pi>5000 and close(90*pi/180,pi/2)
assert close(arc(3,pi/3),pi) and 3*60==180
assert close(sector(10,1),50) and s3(tri(10,1))==42.1 and s3(seg(10,1))==7.93 and s3(50+tri(10,1))==92.1
assert s3(chord(10,1))==9.59 and s3(arc(10,1)+chord(10,1))==19.6
assert s3(10*math.sin(1.2))==9.32
assert close(7/3,2.3333333333333335) and close(0.5*9*7/3,10.5) and close(0.5*9*2.3,10.35)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)
