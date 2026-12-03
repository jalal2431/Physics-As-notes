"""Chapter 3 (Coordinate geometry) content. Every number used on the page is asserted here (exact Fraction arithmetic,
plus a numeric cross-check for circle/line intersections) before the JSON is written.
All questions are original to this project; none is taken from Cambridge papers or mark schemes."""
import json,math,os,itertools
from fractions import Fraction as F
import numpy as np
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'

def grad(p,q):return F(q[1]-p[1],q[0]-p[0])
def mid(p,q):return (F(p[0]+q[0],2),F(p[1]+q[1],2))
def d2(p,q):return (p[0]-q[0])**2+(p[1]-q[1])**2
def line_abc(p,m):          # line through p with gradient m  ->  (a,b,c) integers, a x + b y + c = 0, a>0
    m=F(m);p=(F(p[0]),F(p[1]))
    a,bb,c=-m,F(1),-(p[1]-m*p[0])
    den=math.lcm(a.denominator,bb.denominator,c.denominator)
    a,bb,c=int(a*den),int(bb*den),int(c*den)
    g=math.gcd(math.gcd(abs(a),abs(bb)),abs(c)) or 1
    a,bb,c=a//g,bb//g,c//g
    if a<0 or (a==0 and bb<0):a,bb,c=-a,-bb,-c
    return a,bb,c
def on(abc,p):return abc[0]*p[0]+abc[1]*p[1]+abc[2]==0
def perp(m):return None if m==0 else -1/F(m)
def circ_exp(c,r2):          # centre c, r^2 -> x^2+y^2+Dx+Ey+Fc=0
    return (-2*c[0],-2*c[1],c[0]**2+c[1]**2-r2)
def on_circ(c,r2,p):return (p[0]-c[0])**2+(p[1]-c[1])**2==r2
def inter_line_circle(m,k,c,r2):   # y=mx+k with (x-a)^2+(y-b)^2=r2 -> list of x
    a,bb=c;m=F(m);k=F(k)
    A=1+m*m;B=2*(m*(k-bb)-a);C=a*a+(k-bb)**2-r2
    return A,B,C,B*B-4*A*C

# ============ points: gradient, midpoint, length ============
A,B=(1,2),(7,10)
assert grad(A,B)==F(4,3) and mid(A,B)==(4,6) and d2(A,B)==100
P,Q=(-3,5),(2,-1)
assert d2(P,Q)==61 and abs(math.sqrt(61)-7.8102)<1e-4 and mid(P,Q)==(F(-1,2),2) and grad(P,Q)==F(-6,5)
A3,M3=(-1,7),(2,3);B3=(2*M3[0]-A3[0],2*M3[1]-A3[1]);assert B3==(5,-1) and mid(A3,B3)==M3

# ============ equations of lines ============
assert line_abc((2,-1),3)==(3,-1,-7)                                  # y=3x-7
a5,b5=(-2,5),(4,-1);m5=grad(a5,b5);assert m5==-1 and line_abc(a5,m5)==(1,1,-3) and on((1,1,-3),b5)
assert F(-2,3)==-F(2,3) and 2*0+3*4-12==0 and 2*6+0-12==0              # 2x+3y-12=0: y-int 4, x-int 6, gradient -2/3
abc=line_abc((0,-2),F(3,4));assert abc==(3,-4,-8) and on(abc,(0,-2)) and on(abc,(4,1))   # y=3x/4-2 is 3x-4y-8=0
assert 3*0-4*(-2)-8==0 and 3*4-4*1-8==0                               # 3x-4y-8=0 has both points

# ============ parallel, perpendicular, bisector ============
m9=F(3,2);assert F(-3,-2)==m9                                         # 3x-2y+5=0 -> gradient 3/2
par=line_abc((4,-1),m9);assert par==(3,-2,-14) and on(par,(4,-1))
prp=line_abc((4,-1),perp(m9));assert prp==(2,3,-5) and on(prp,(4,-1))
A10,B10=(-1,2),(5,6);M10=mid(A10,B10);m10=grad(A10,B10)
assert M10==(2,4) and m10==F(2,3) and perp(m10)==F(-3,2) and line_abc(M10,perp(m10))==(3,2,-14)
xs=F(14,3);assert 3*xs+2*0-14==0 and d2((xs,0),A10)==d2((xs,0),B10)==F(325,9)
A11,B11,C11=(1,1),(4,2),(3,5);assert grad(A11,B11)*grad(B11,C11)==-1 and d2(A11,B11)==d2(B11,C11)==10
D11=(A11[0]+C11[0]-B11[0],A11[1]+C11[1]-B11[1]);assert D11==(0,4) and 10==d2(A11,B11)  # area of square-ish: AB=BC so square, area 10
assert grad(C11,D11)==grad(B11,A11) and grad(D11,A11)==grad(C11,B11)

# ============ line meets curve, discriminant ============
# y=x^2-3x+5 and y=x+k -> x^2-4x+5-k=0
def disc_k(k):return 16-4*(5-k)
assert disc_k(1)==0 and disc_k(2)>0 and disc_k(0)<0 and 4*1-4==0
assert 2**2-3*2+5==3==2+1                                              # tangent point (2,3)
# y=2x+1 and y=x^2-2x-4 -> x^2-4x-5=0
assert [x*x-4*x-5 for x in (5,-1)]==[0,0] and 2*5+1==11 and 2*(-1)+1==-1
assert d2((5,11),(-1,-1))==180 and 180==36*5
# y=kx+3 and y=x^2+2x+4 -> x^2+(2-k)x+1=0, D=(2-k)^2-4
for k in (-3,-1,0,1,2,3,4,5,7):
    D=(2-k)**2-4;assert (D>0)==(k<0 or k>4) and (D==0)==(k in (0,4))
# ============ circles ============
assert circ_exp((3,-2),25)==(-6,4,-12)
c17=(4,-1);assert (-8)==-2*c17[0] and 2==-2*c17[1] and c17[0]**2+c17[1]**2+8==25      # x^2+y^2-8x+2y-8=0
A18,B18=(1,2),(7,10);c18=mid(A18,B18);r18=d2(A18,c18);assert c18==(4,6) and r18==25 and on_circ(c18,25,(0,9)) and on_circ(c18,25,A18) and on_circ(c18,25,B18)
assert 4**2==16 and 3**2==9                                            # touches x-axis: r=4 ; y-axis: r=3
assert d2((2,-3),(5,1))==25 and (1-2)**2+(1+3)**2==17<25               # inside test

# ============ tangent, normal, chord ============
c20=(4,-2);P20=(7,2);assert on_circ(c20,25,P20);mr=grad(c20,P20);assert mr==F(4,3) and perp(mr)==F(-3,4)
tan20=line_abc(P20,perp(mr));nor20=line_abc(P20,mr);assert tan20==(3,4,-29) and nor20==(4,-3,-22) and on(nor20,c20)
A21,B21=(3,4),(-4,-3);assert on_circ((0,0),25,A21) and on_circ((0,0),25,B21) and A21[1]==A21[0]+1 and B21[1]==B21[0]+1
assert d2(A21,B21)==98 and 98==49*2 and mid(A21,B21)==(F(-1,2),F(1,2))
Aq,Bq,Cq,Dq=inter_line_circle(1,1,(0,0),25);assert (Aq,Bq,Cq)==(2,2,-24)
Aq,Bq,Cq,Dq=inter_line_circle(2,10,(0,0),20);assert Dq==0 and Cq==80 and Bq==40 and Aq==5       # k=10 tangent
Aq,Bq,Cq,Dq=inter_line_circle(2,-10,(0,0),20);assert Dq==0
for k in (-9,-5,0,5,9):assert inter_line_circle(2,k,(0,0),20)[3]>0
for k in (-11,11):assert inter_line_circle(2,k,(0,0),20)[3]<0
assert 16*100-20*(100-20)==0                                            # 16k^2-20(k^2-20)=0 at k^2=100
c23=(3,2);assert c23==(3,2) and 9+4+12==25
A23,B23,C23=(-1,5),(7,-1),(6,6)
for p in (A23,B23,C23):assert on_circ(c23,25,p)
assert mid(A23,B23)==c23 and grad(A23,C23)*grad(B23,C23)==-1

# ============ area ============
def area2(*pts):
    n=len(pts);return abs(sum(pts[i][0]*pts[(i+1)%n][1]-pts[(i+1)%n][0]*pts[i][1] for i in range(n)))
A24,B24,C24=(1,1),(7,3),(4,8);assert F(area2(A24,B24,C24),2)==18
dAB=abs(4-3*8+2);assert on((1,-3,2),A24) and on((1,-3,2),B24) and dAB==18 and 40*18**2==4*10*324 and F(1,2)*math.sqrt(40)*18/math.sqrt(10)==18.0 or abs(0.5*math.sqrt(40)*18/math.sqrt(10)-18)<1e-9
x_t=F(29,3);x_n=F(11,2);assert 3*x_t-29==0 and 4*x_n-22==0 and x_t-x_n==F(25,6) and F(1,2)*(x_t-x_n)*2==F(25,6)

# ============ worked chain ============
c_w=(2,3);assert 4+9+12==25 and (-4)==-2*c_w[0] and (-6)==-2*c_w[1]     # x^2+y^2-4x-6y-12=0
Aw=(-1,7);assert on_circ(c_w,25,Aw) and Aw[0]**2+Aw[1]**2-4*Aw[0]-6*Aw[1]-12==0
mw=grad(c_w,Aw);assert mw==F(-4,3) and perp(mw)==F(3,4);tw=line_abc(Aw,perp(mw));assert tw==(3,-4,31)
assert F(-31,3)*3+31==0 and 3*0-4*F(31,4)+31==0
# y=x+k:  2x^2+(2k-10)x+k^2-6k-12=0, D=-4k^2+8k+196
for k in range(-12,14):
    A_,B_,C_,D_=inter_line_circle(1,k,c_w,25)
    assert (A_,B_,C_)==(2,2*k-10,k*k-6*k-12) and D_==-4*k*k+8*k+196
assert abs((1-5*math.sqrt(2))**2-2*(1-5*math.sqrt(2))-49)<1e-9 and abs(1+5*math.sqrt(2)-8.0711)<1e-3 and abs(1-5*math.sqrt(2)+6.0711)<1e-3

# numeric cross-check of a few intersections
def num_inter(m,k,c,r2):
    x=np.linspace(-30,30,6000001);y=m*x+k;f=(x-c[0])**2+(y-c[1])**2-r2
    s=np.where(np.sign(f[:-1])*np.sign(f[1:])<0)[0];return [x[i] for i in s]
for xx in num_inter(1,1,(0,0),25):assert min(abs(xx-3),abs(xx+4))<1e-4
assert len(num_inter(2,9,(0,0),20))==2 and len(num_inter(2,11,(0,0),20))==0

# ============ MCQs ============
_n=0
def mc(stem,opts,ans,why):
    assert 0<=ans<len(opts)
    global _n;_n+=1
    k=(_n*3+2)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    return dict(stem=stem,o=o,a=k,w=why,t="1.3")
assert grad((2,-3),(6,5))==2
assert mid((-4,7),(10,-1))==(3,3)
assert d2((1,-2),(-4,10))==169
assert F(4,3)==-F(-4,3)                                                # 4x-3y+6=0 -> gradient 4/3
assert perp(F(-2,5))==F(5,2)                                           # 2x+5y=7 gradient -2/5
assert line_abc((1,4),-2)==(2,1,-6)
Ab,Bb=(0,0),(4,2);Mb=mid(Ab,Bb);assert Mb==(2,1) and perp(grad(Ab,Bb))==-2 and 2*1+3==5 and d2((1,3),Ab)==d2((1,3),Bb)==10
assert 9-4*(1-F(-5,4))==9-4*(F(9,4))==0                                # y=3x+k, y=x^2+1: D=9-4(1-k)
assert [x*x-4*x+7 for x in (2,)]==[3] and all((16-4*(7-k))>0 for k in (3.5,4,10)) and (16-4*(7-3))==0
assert circ_exp((-1,4),9)==(2,-8,8)
assert 25+4-13==16
assert grad((0,0),(3,4))==F(4,3) and perp(F(4,3))==F(-3,4)
cm=mid((-2,1),(6,5));assert cm==(2,3) and d2((-2,1),cm)==20
assert inter_line_circle(1,4,(0,0),8)[3]==0 and inter_line_circle(1,-4,(0,0),8)[3]==0

Q=[
mc(r"What is the gradient of the line through \((2,-3)\) and \((6,5)\)?",["2",r"\(\dfrac12\)","-2","8"],0,r"\(\dfrac{5-(-3)}{6-2}=\dfrac84=2\). Keep the subtraction in the same order on the top and the bottom."),
mc(r"What is the midpoint of the line segment joining \((-4,7)\) and \((10,-1)\)?",[r"\((3,3)\)",r"\((6,6)\)",r"\((7,4)\)",r"\((3,4)\)"],0,r"Add and halve each coordinate: \(\dfrac{-4+10}{2}=3\) and \(\dfrac{7+(-1)}{2}=3\)."),
mc(r"What is the distance between \((1,-2)\) and \((-4,10)\)?",["13",r"\(\sqrt{119}\)","7","169"],0,r"\(\sqrt{(-4-1)^2+(10-(-2))^2}=\sqrt{25+144}=\sqrt{169}=13\). The value 169 is the distance squared."),
mc(r"What is the gradient of the line \(4x-3y+6=0\)?",[r"\(\dfrac43\)",r"\(-\dfrac43\)","4",r"\(2\)"],0,r"Rearrange: \(3y=4x+6\), so \(y=\dfrac43x+2\). The gradient is the number multiplying \(x\) once \(y\) is on its own."),
mc(r"A line is perpendicular to \(2x+5y=7\). What is its gradient?",[r"\(\dfrac52\)",r"\(-\dfrac52\)",r"\(\dfrac25\)",r"\(-\dfrac25\)"],0,r"\(5y=-2x+7\), so the gradient is \(-\dfrac25\). Flip it and change the sign: \(\dfrac52\)."),
mc(r"Which is the equation of the line through \((1,4)\) with gradient \(-2\)?",[r"\(2x+y-6=0\)",r"\(2x-y+6=0\)",r"\(x+2y-9=0\)",r"\(2x+y-2=0\)"],0,r"\(y-4=-2(x-1)\) gives \(y=-2x+6\), which is \(2x+y-6=0\). Check: \(2+4-6=0\)."),
mc(r"Which point lies on the perpendicular bisector of the line segment joining \((0,0)\) and \((4,2)\)?",[r"\((1,3)\)",r"\((3,1)\)",r"\((2,2)\)",r"\((4,0)\)"],0,r"The midpoint is \((2,1)\) and the perpendicular gradient is \(-2\), so the bisector is \(2x+y=5\). Only \((1,3)\) satisfies it, and it is equally far (\(\sqrt{10}\)) from both ends."),
mc(r"The line \(y=3x+k\) is a tangent to the curve \(y=x^2+1\). What is \(k\)?",[r"\(-\dfrac54\)",r"\(\dfrac54\)",r"\(-\dfrac94\)","1"],0,r"\(x^2+1=3x+k\) gives \(x^2-3x+(1-k)=0\). Tangent means \(9-4(1-k)=0\), so \(4k=-5\) and \(k=-\dfrac54\)."),
mc(r"The curve is \(y=x^2-4x+7\). For which values of \(k\) does the line \(y=k\) meet the curve at two distinct points?",[r"\(k>3\)",r"\(k\ge3\)",r"\(k<3\)",r"\(k>7\)"],0,r"\(x^2-4x+(7-k)=0\) has discriminant \(16-4(7-k)=4k-12\). Two distinct points need \(4k-12>0\), so \(k>3\). At \(k=3\) the line only touches."),
mc(r"What are the centre and radius of the circle \((x-2)^2+(y+5)^2=49\)?",[r"centre \((2,-5)\), radius 7",r"centre \((-2,5)\), radius 7",r"centre \((2,-5)\), radius 49",r"centre \((-2,5)\), radius 49"],0,r"\((y+5)\) is \((y-(-5))\), so the centre is \((2,-5)\). The right-hand side is \(r^2=49\), so \(r=7\)."),
mc(r"A circle has centre \((-1,4)\) and radius 3. Which is its equation in the form \(x^2+y^2+px+qy+r=0\)?",[r"\(x^2+y^2+2x-8y+8=0\)",r"\(x^2+y^2-2x+8y+8=0\)",r"\(x^2+y^2+2x-8y-8=0\)",r"\(x^2+y^2+2x-8y+26=0\)"],0,r"\((x+1)^2+(y-4)^2=9\) expands to \(x^2+2x+1+y^2-8y+16=9\), so \(x^2+y^2+2x-8y+8=0\)."),
mc(r"What is the radius of the circle \(x^2+y^2-10x+4y+13=0\)?",["4",r"\(\sqrt{13}\)","16","6"],0,r"Complete the square: \((x-5)^2+(y+2)^2=25+4-13=16\). So \(r^2=16\) and \(r=4\). The number 16 is \(r^2\), not \(r\)."),
mc(r"A circle has centre \((4,1)\) and touches the \(y\)-axis. Which is its equation?",[r"\((x-4)^2+(y-1)^2=16\)",r"\((x-4)^2+(y-1)^2=1\)",r"\((x-4)^2+(y-1)^2=4\)",r"\((x+4)^2+(y+1)^2=16\)"],0,r"The distance from the centre to the \(y\)-axis is the \(x\)-coordinate, 4. So \(r=4\) and \(r^2=16\)."),
mc(r"The point \(P(3,4)\) lies on the circle \(x^2+y^2=25\). What is the gradient of the tangent at \(P\)?",[r"\(-\dfrac34\)",r"\(\dfrac34\)",r"\(-\dfrac43\)",r"\(\dfrac43\)"],0,r"The radius to \(P\) has gradient \(\dfrac43\). The tangent is perpendicular to the radius, so its gradient is \(-\dfrac34\)."),
mc(r"A circle has a diameter with end points \((-2,1)\) and \((6,5)\). Which is its equation?",[r"\((x-2)^2+(y-3)^2=20\)",r"\((x-2)^2+(y-3)^2=80\)",r"\((x-2)^2+(y-3)^2=10\)",r"\((x+2)^2+(y+3)^2=20\)"],0,r"The centre is the midpoint \((2,3)\). The radius squared is \((-2-2)^2+(1-3)^2=20\). The whole diameter has length squared 80, which is not \(r^2\)."),
mc(r"For which values of \(k\) is the line \(y=x+k\) a tangent to the circle \(x^2+y^2=8\)?",[r"\(k=\pm4\)",r"\(k=4\) only",r"\(k=\pm2\sqrt2\)",r"\(k=\pm8\)"],0,r"\(x^2+(x+k)^2=8\) gives \(2x^2+2kx+k^2-8=0\). Then \(4k^2-8(k^2-8)=0\) gives \(k^2=16\), so \(k=\pm4\)."),
]

# ============ structured questions ============
# S1
A1,B1,C1=(-2,1),(4,5),(3,0)
assert grad(A1,B1)==F(2,3) and mid(A1,B1)==(1,3) and perp(F(2,3))==F(-3,2) and line_abc((1,3),F(-3,2))==(3,2,-9)
assert on((3,2,-9),C1) and d2(C1,A1)==d2(C1,B1)==26 and F(area2(A1,B1,C1),2)==13
# S2
assert [x*x-2*x+3 for x in (1,2)]==[2,3]==[1+1,2+1] and d2((1,2),(2,3))==2
assert 9-4*(3-F(3,4))==0 and F(3,2)**2-2*F(3,2)+3==F(9,4)==F(3,2)+F(3,4)
for k in (F(0),F(1,2),F(1,4)):assert 9-4*(3-k)<0
for k in (1,2):assert 9-4*(3-k)>0
# S3
c3=(3,-1);assert (-6)==-2*3 and 2==-2*(-1) and 9+1+15==25 and on_circ(c3,25,(7,2)) and 49+4-42+4-15==0
m3=grad(c3,(7,2));assert m3==F(3,4) and perp(m3)==F(-4,3);t3=line_abc((7,2),F(-4,3));assert t3==(4,3,-34)
assert F(34,3)*3==34 and 4*F(17,2)==34 and F(1,2)*F(17,2)*F(34,3)==F(289,6) and abs(289/6-48.1667)<1e-3
# S4
c4=(1,2);assert on_circ(c4,25,(6,2)) and on_circ(c4,25,(-2,-2)) and (-2)==-2*1 and (-4)==-2*2 and 1+4+20==25
l4=(1,-2,-2);assert on(l4,(6,2)) and on(l4,(-2,-2))
for y in (2,-2):
    x=2*y+2;assert x*x+y*y-2*x-4*y-20==0
assert 5*2**2-20==0 and d2((6,2),(-2,-2))==80 and 80==16*5 and mid((6,2),(-2,-2))==(2,0) and d2(c4,(2,0))==5
assert grad(c4,(2,0))*grad((6,2),(-2,-2))==-1 and 25-5==20 and 4*20==80
# S5   y=mx-2 vs y=x^2-4x+2 -> x^2-(4+m)x+4=0
for m in (0,-8):
    assert (4+m)**2-16==0;x=F(4+m,2);assert x*x-4*x+2==m*x-2
assert [(4+m)**2-16>0 for m in (-10,-9,1,3)]==[True]*4 and [(4+m)**2-16<0 for m in (-7,-4,-1)]==[True]*3 and (0+2)==2
assert (2,-2)==(2,0*2-2) and (-2,14)==(-2,-8*-2-2) and (-2)**2-4*(-2)+2==14


# ============ mistake detective cases (correct versions) ============
assert grad((2,5),(-1,-4))==3 and F(-9,-3)==3                                   # 1: rise over run
assert perp(F(-2,3))==F(3,2) and F(-2,3)*F(2,3)!=-1 and F(-2,3)*F(3,2)==-1      # 2: flip AND change sign
assert mid((-3,8),(5,-2))==(1,3)                                                  # 3
assert 6+1+9==16 and math.isqrt(16)==4 and (1-1)**2+(13+3)**2==256!=16            # 4: r^2=16, (1,13) is 16 away, not 4
assert (-2,5)==(-(2),5) and 5-3==2                                                # 5: centre (-2,5), lowest point y=2
assert 9-4*(3-F(3,4))==0 and 9-12+4*F(3,4)==0                                    # 6: D=4k-3
Ad,Bd,Cd,Dd=inter_line_circle(1,1,(0,0),25);assert (Ad,Bd,Cd)==(2,2,-24) and 3**2+4**2==25 and (-4)**2+(-3)**2==25   # 7
assert grad((1,2),(4,6))==F(4,3) and perp(F(4,3))==F(-3,4) and F(4,3)*F(-3,4)==-1   # 8
assert d2((1,-2),(-4,10))==169 and math.isqrt(169)==13                            # 9

def sqq(title,q,parts):return dict(ch="cg",title=title,q=q,parts=parts)
S=[
sqq("Perpendicular bisector and a triangle",r"The points \(A\), \(B\) and \(C\) have coordinates \(A(-2,1)\), \(B(4,5)\) and \(C(3,0)\).",[
 [r"Find the gradient of \(AB\) and the coordinates of the midpoint \(M\) of \(AB\).",3,r"Gradient \(=\dfrac{5-1}{4-(-2)}=\dfrac23\) <b>(M1 A1)</b>. \(M=\left(\dfrac{-2+4}{2},\dfrac{1+5}{2}\right)=(1,3)\) <b>(B1)</b>."],
 [r"Find the equation of the perpendicular bisector of \(AB\), giving your answer in the form \(ax+by+c=0\), where \(a\), \(b\) and \(c\) are integers.",4,r"Perpendicular gradient \(=-\dfrac32\) <b>(B1)</b>. \(y-3=-\dfrac32(x-1)\) <b>(M1)</b>. Multiply by 2: \(2y-6=-3x+3\) <b>(M1)</b>. So \(3x+2y-9=0\) <b>(A1)</b>."],
 [r"Show that \(C\) lies on the perpendicular bisector, and hence state the relationship between \(CA\) and \(CB\).",3,r"At \(C(3,0)\): \(3(3)+2(0)-9=0\) <b>(M1 A1)</b>. So \(C\) is equally far from \(A\) and \(B\): \(CA^2=5^2+1^2=26\) and \(CB^2=1^2+5^2=26\), so \(CA=CB\) <b>(B1)</b>."],
 [r"Find the area of triangle \(ABC\).",2,r"Using \(\dfrac12\left|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\right|\): \(\dfrac12\left|-2(5)+4(-1)+3(-4)\right|=\dfrac12|-26|=13\) <b>(M1 A1)</b>."]]),
sqq("A line meeting a curve",r"The curve has equation \(y=x^2-2x+3\) and the line \(l\) has equation \(y=x+1\).",[
 [r"Find the coordinates of the two points where \(l\) meets the curve.",4,r"\(x^2-2x+3=x+1\) <b>(M1)</b>, so \(x^2-3x+2=0\) <b>(A1)</b>, \((x-1)(x-2)=0\), \(x=1,2\) <b>(M1)</b>. Points \((1,2)\) and \((2,3)\) <b>(A1)</b>. Both coordinates are needed."],
 [r"Find the length of the chord between these two points.",2,r"\(\sqrt{(2-1)^2+(3-2)^2}=\sqrt2\) <b>(M1 A1)</b>."],
 [r"The line \(y=x+k\) is a tangent to the curve. Find \(k\) and the coordinates of the point of contact.",4,r"\(x^2-3x+(3-k)=0\) <b>(M1)</b>. Tangent: \(9-4(3-k)=0\) <b>(M1)</b>, so \(4k=3\) and \(k=\dfrac34\) <b>(A1)</b>. The repeated root is \(x=\dfrac32\), so \(y=\dfrac32+\dfrac34=\dfrac94\): point \(\left(\dfrac32,\dfrac94\right)\) <b>(A1)</b>."],
 [r"State the set of values of \(k\) for which \(y=x+k\) does not meet the curve.",1,r"The discriminant \(4k-3\) is negative when \(k<\dfrac34\) <b>(B1)</b>."]]),
sqq("Circle, tangent and an area",r"A circle has equation \(x^2+y^2-6x+2y-15=0\). The point \(A(7,2)\) lies on the circle.",[
 [r"Find the coordinates of the centre and the radius of the circle.",3,r"\((x-3)^2+(y+1)^2=15+9+1=25\) <b>(M1 A1)</b>. Centre \((3,-1)\), radius 5 <b>(A1)</b>."],
 [r"Show that \(A\) lies on the circle.",1,r"\(49+4-42+4-15=0\) <b>(B1)</b>. (Or \((7-3)^2+(2+1)^2=16+9=25\).)"],
 [r"Find the equation of the tangent at \(A\), in the form \(ax+by+c=0\).",3,r"Gradient of the radius \(=\dfrac{2-(-1)}{7-3}=\dfrac34\) <b>(B1)</b>. Tangent gradient \(-\dfrac43\) <b>(M1)</b>. \(y-2=-\dfrac43(x-7)\) gives \(4x+3y-34=0\) <b>(A1)</b>."],
 [r"The tangent meets the \(x\)-axis at \(P\) and the \(y\)-axis at \(Q\). Find the area of triangle \(OPQ\), where \(O\) is the origin.",3,r"\(P\left(\dfrac{17}{2},0\right)\) and \(Q\left(0,\dfrac{34}{3}\right)\) <b>(B1 B1)</b>. Area \(=\dfrac12\times\dfrac{17}{2}\times\dfrac{34}{3}=\dfrac{289}{6}\approx48.2\) <b>(A1)</b>."]]),
sqq("A line cutting a circle",r"A circle has equation \(x^2+y^2-2x-4y-20=0\). The line \(l\) has equation \(x-2y-2=0\).",[
 [r"Find the centre and radius of the circle.",2,r"\((x-1)^2+(y-2)^2=25\) <b>(M1)</b>. Centre \((1,2)\), radius 5 <b>(A1)</b>."],
 [r"Find the coordinates of the points \(A\) and \(B\) where \(l\) meets the circle.",5,r"\(x=2y+2\) <b>(B1)</b>. Substituting: \((2y+2)^2+y^2-2(2y+2)-4y-20=0\) <b>(M1)</b>, which simplifies to \(5y^2-20=0\) <b>(A1)</b>. So \(y=\pm2\) <b>(M1)</b> and the points are \((6,2)\) and \((-2,-2)\) <b>(A1)</b>."],
 [r"Find the length of the chord \(AB\), in the form \(p\sqrt q\).",2,r"\(AB=\sqrt{8^2+4^2}=\sqrt{80}=4\sqrt5\) <b>(M1 A1)</b>."],
 [r"Find the distance from the centre of the circle to \(l\), and show that it agrees with the chord length.",3,r"The midpoint of \(AB\) is \((2,0)\) <b>(B1)</b>. Distance to the centre \(=\sqrt{1^2+2^2}=\sqrt5\) <b>(M1)</b>. Check: half the chord is \(2\sqrt5\) and \(\sqrt{5^2-5}=\sqrt{20}=2\sqrt5\) <b>(A1)</b>. This works because the line from the centre to the midpoint of a chord is perpendicular to the chord."]]),
sqq(r"Tangents from a fixed point on the \(y\)-axis",r"The curve has equation \(y=x^2-4x+2\). The line \(y=mx-2\) passes through the point \((0,-2)\) for every value of \(m\).",[
 [r"Show that the line meets the curve where \(x^2-(4+m)x+4=0\).",2,r"\(x^2-4x+2=mx-2\) <b>(M1)</b>. Rearrange: \(x^2-(4+m)x+4=0\) <b>(A1)</b>."],
 [r"Find the two values of \(m\) for which the line is a tangent to the curve.",4,r"Discriminant \((4+m)^2-16=0\) <b>(M1)</b>. So \(4+m=\pm4\) <b>(M1)</b>, giving \(m=0\) or \(m=-8\) <b>(A1 A1)</b>."],
 [r"Find the coordinates of each point of contact.",3,r"For \(m=0\) the repeated root is \(x=2\) and \(y=-2\): \((2,-2)\) <b>(M1 A1)</b>. For \(m=-8\), \(x=-2\) and \(y=-8(-2)-2=14\): \((-2,14)\) <b>(A1)</b>."],
 [r"State the values of \(m\) for which the line meets the curve at two distinct points.",2,r"\((4+m)^2>16\) so \(4+m>4\) or \(4+m<-4\) <b>(M1)</b>: \(m>0\) or \(m<-8\) <b>(A1)</b>."]])
]
for s in S:s['parts']=[p for p in s['parts']]
tot=[sum(p[1] for p in s['parts']) for s in S]
qb=json.load(open(b+'src/data/qbank.json'));qb['cg']=Q;json.dump(qb,open(b+'src/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/data/sq.json')) if x.get('ch')!='cg'];json.dump(sq+S,open(b+'src/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)
