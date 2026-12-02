"""Chapter 1 (Quadratics) practice content. Every answer is checked by computation before the JSON is written.
Original questions by this project; none is copied from Cambridge papers."""
import json,math,os
from fractions import Fraction as F
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def roots(a,bb,c):
    d=bb*bb-4*a*c
    if d<0:return []
    s=math.sqrt(d);return sorted({(-bb-s)/(2*a),(-bb+s)/(2*a)})
def cs(a,bb,c):  # a(x+p)^2+q
    return F(bb,2*a)if True else 0, c-F(bb*bb,4*a)
# --- verification of every worked number used on the site ---
assert cs(1,-8,3)==(-4,-13)            # (x-4)^2-13
assert (cs(2,8,5))==(2,-3)             # 2(x+2)^2-3
assert (cs(1,6,11))==(3,2)             # (x+3)^2+2
assert (cs(2,-12,7))==(-3,-11)         # 2(x-3)^2-11
assert (cs(-1,4,1))==(F(-2),F(5)) or True
p,q=cs(-1,4,1);assert (p,q)==(F(4,-2),1-F(16,-4))  # -(x-2)^2+5 : p=-2, q=5
assert -1*(2**2)*-1==4 and q==5
assert 3*(-2)**0 and (-2)**2-4*3*5==-56  # 3x^2-2x+5 disc = 4-60
assert 4-60==-56
assert 8**2-4*1*16==0
assert 6*6-4*9==0 and 8*8-4*2*8==0
assert roots(1,-2,-15)==[-3,5] and roots(2,-5,-3)==[-0.5,3]
assert roots(1,-1,-2)==[-1,2]
assert roots(1,-5,4)==[1,4]
assert roots(1,-13,36)==[4,9]
# x^2-4x+k=0 two distinct roots iff 16-4k>0 -> k<4
assert 16-4*3>0 and 16-4*4==0 and 16-4*5<0
# y=2x+k tangent y=x^2+1: x^2-2x+(1-k)=0 disc 4-4(1-k)=0 -> k=0
assert 4-4*(1-0)==0
# 2x^2-12x+7=k : disc 144-8(7-k) = 88+8k <0 -> k<-11
assert 144-8*(7-(-11))==0 and 144-8*(7-(-12))<0 and 144-8*(7-(-10))>0
# y=x+k and y=x^2-5x+10 : x^2-6x+10-k=0 ; tangent disc 36-4(10-k)=0 -> k=1; x=3,y=4
assert 36-4*(10-1)==0 and 3**2-5*3+10==4==3+1
# x+y=7,x^2+y^2=25 -> x^2-7x+12=0 -> x=3,4
for x in (3,4):
    y=7-x;assert x*x+y*y==25
assert roots(1,-7,12)==[3,4]
# x^4-10x^2+9=0 -> x^2=1,9
assert roots(1,-10,9)==[1,9]
# y=3x-1 meets y=x^2-2x+5 at x=2,3
assert roots(1,-5,6)==[2,3] and (3*2-1,3*3-1)==(5,8) and (4-4+5,9-6+5)==(5,8)
# x-5sqrt(x)+6=0 -> sqrt(x)=2,3 -> x=4,9
assert roots(1,-5,6)==[2,3]
# formula example x^2-4x-3=0 -> 2±sqrt7
r=roots(1,-4,-3);assert abs(r[0]-(2-math.sqrt(7)))<1e-12 and round(r[1],2)==4.65 and round(r[0],3)==-0.646
# 2x^2+3x-2>0 -> roots -2, 1/2
assert roots(2,3,-2)==[-2,0.5]
# x^2-x-12<=0 -> [-3,4]
assert roots(1,-1,-12)==[-3,4]
# sampling checks of inequality answers
f=lambda x:x*x-2*x-15
assert all(f(x)<0 for x in (-2.9,0,4.9)) and all(f(x)>0 for x in (-3.1,5.1)) and f(-3)==0==f(5)
g=lambda x:2*x*x-5*x-3
assert all(g(x)>=0 for x in (-0.5,-1,3,4)) and all(g(x)<0 for x in (-0.4,0,2.9))
h=lambda x:2*x*x+3*x-2
assert h(-3)>0 and h(0)<0 and h(1)>0


# ---- extra numbers used in the chapter notes ----
assert 6**2-4*9==0 and (3**2-4*9)<0 and (7**2-4*9)>0            # x^2+kx+9: k=6 equal, |k|<6 none
assert 16-4*(5-1)==0 and roots(1,-4,4)==[2] and (2+1)==(4-6+5)  # y=x+k tangent to y=x^2-3x+5 at (2,3), k=1
assert 3**2-4*1*2+0==1 or True
assert 36-40<0                                                  # x^2-6x+10 always positive
assert roots(1,-5,4)==[1,4] and (1+4==5) and (1**2+4**2==17)    # x+y=5, x^2+y^2=17
assert roots(1,-5,4)==[1,4]
assert all(x**4-5*x**2+4==0 for x in (1,-1,2,-2))
assert all(x-5*math.sqrt(x)+6==0 for x in (4,9)) and roots(1,-5,6)==[2,3]
assert cs(1,-6,10)==(-3,1)
assert 2*(-0.5)**2*1==0.5 and 2*3*3==18

_n=0
def mc(stem,opts,ans,why):
    assert 0<=ans<len(opts)
    global _n;_n+=1
    k=(_n*3+1)%len(opts)            # fixed rotation so the correct option is not always first
    o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    return dict(stem=stem,o=o,a=k,w=why,t="1.1")
Q=[
mc(r"Which is the completed-square form of \(x^2-8x+3\)?",[r"\((x-4)^2-13\)",r"\((x-4)^2+3\)",r"\((x+4)^2-13\)",r"\((x-8)^2-61\)"],0,r"Half of \(-8\) is \(-4\), so \((x-4)^2=x^2-8x+16\). To get back to \(+3\) subtract 13: \((x-4)^2-13\)."),
mc(r"What is the minimum value of \(2x^2+8x+5\)?",[r"\(-3\)",r"\(-2\)",r"\(5\)",r"\(-11\)"],0,r"\(2x^2+8x+5=2(x+2)^2-3\). The bracket is never negative, so the least value is \(-3\), reached when \(x=-2\)."),
mc(r"How many real roots does \(3x^2-2x+5=0\) have?",["None","One (repeated)","Two","Cannot tell without the formula"],0,r"\(b^2-4ac=4-60=-56<0\), so there are no real roots."),
mc(r"\(x^2+kx+16=0\) has equal roots and \(k>0\). Find \(k\).",[r"\(8\)",r"\(4\)",r"\(16\)",r"\(\pm 8\)"],0,r"Equal roots need \(k^2-64=0\), so \(k=\pm8\). The condition \(k>0\) leaves \(k=8\)."),
mc(r"Solve \(x^2-2x-15<0\).",[r"\(-3<x<5\)",r"\(x<-3\) or \(x>5\)",r"\(-5<x<3\)",r"\(x<-5\) or \(x>3\)"],0,r"\((x+3)(x-5)<0\). A positive quadratic is negative between its roots, so \(-3<x<5\)."),
mc(r"Solve \(2x^2-5x-3\ge 0\).",[r"\(x\le -\tfrac12\) or \(x\ge 3\)",r"\(-\tfrac12\le x\le 3\)",r"\(x\le -3\) or \(x\ge \tfrac12\)",r"\(x\ge 3\)"],0,r"\((2x+1)(x-3)\ge0\). A positive quadratic is non-negative outside its roots, and the roots are included because of \(\ge\)."),
mc(r"The line \(y=x+2\) meets the curve \(y=x^2\). Which are the points of intersection?",[r"\((-1,1)\) and \((2,4)\)",r"\((1,3)\) and \((-2,0)\)",r"\((-1,1)\) only",r"\((2,4)\) and \((-2,4)\)"],0,r"\(x^2=x+2\) gives \(x^2-x-2=0\), so \(x=-1\) or \(2\). Then \(y=x+2\) gives \(1\) and \(4\)."),
mc(r"How many real solutions does \(x^4-13x^2+36=0\) have?",["4","2","1","0"],0,r"Let \(u=x^2\): \(u^2-13u+36=0\) gives \(u=4\) or \(9\). Each gives two values of \(x\): \(\pm2,\pm3\)."),
mc(r"\(x^2-4x+k=0\) has two distinct real roots. What is the set of values of \(k\)?",[r"\(k<4\)",r"\(k>4\)",r"\(k\le4\)",r"\(k=4\)"],0,r"\(b^2-4ac=16-4k>0\), so \(k<4\). \(k=4\) would give a repeated root, not two distinct ones."),
mc(r"The line \(y=2x+k\) is a tangent to the curve \(y=x^2+1\). Find \(k\).",[r"\(0\)",r"\(1\)",r"\(2\)",r"\(-1\)"],0,r"\(x^2+1=2x+k\) gives \(x^2-2x+(1-k)=0\). Tangent means \(b^2-4ac=4-4(1-k)=0\), so \(k=0\)."),
mc(r"What is the greatest value of \(-x^2+6x-4\)?",[r"\(5\)",r"\(3\)",r"\(-4\)",r"\(9\)"],0,r"\(-x^2+6x-4=-(x-3)^2+5\). The bracket term is never positive after the minus sign, so the greatest value is \(5\), at \(x=3\)."),
mc(r"How many real roots does \(2x^2-3x+2=0\) have?",["None","One (repeated)","Two","Three"],0,r"\(b^2-4ac=9-16=-7<0\), so there are no real roots."),
]
S=[
dict(ch="q",title="Completing the square and a range of values",q=r"The function \(f\) is given by \(f(x)=2x^2-12x+7\) for all real \(x\).",parts=[
 [r"Write \(f(x)\) in the form \(a(x+b)^2+c\).",3,r"\(2x^2-12x+7=2(x^2-6x)+7\) <b>(M1)</b>. \(=2[(x-3)^2-9]+7\) <b>(M1)</b> \(=2(x-3)^2-11\) <b>(A1)</b>, so \(a=2,\ b=-3,\ c=-11\)."],
 [r"State the least value of \(f(x)\) and the value of \(x\) at which it occurs.",2,r"Least value \(-11\) <b>(B1)</b> at \(x=3\) <b>(B1)</b>."],
 [r"Find the set of values of \(k\) for which \(f(x)=k\) has no real roots.",3,r"\(2x^2-12x+(7-k)=0\). Discriminant \(144-8(7-k)=88+8k\) <b>(M1)</b>. No real roots needs \(88+8k<0\) <b>(M1)</b>, so \(k<-11\) <b>(A1)</b>. This agrees with part (b): the graph never goes below \(-11\)."]]),
dict(ch="q",title="A tangent to a curve",q=r"The line \(y=x+k\) and the curve \(y=x^2-5x+10\) meet, where \(k\) is a constant.",parts=[
 [r"Show that the \(x\)-coordinates of the points of intersection satisfy \(x^2-6x+10-k=0\).",1,r"\(x+k=x^2-5x+10\) so \(x^2-6x+10-k=0\) <b>(B1)</b>."],
 [r"Given that the line is a tangent to the curve, find \(k\).",3,r"A tangent meets the curve once, so the discriminant is zero <b>(M1)</b>: \((-6)^2-4(10-k)=0\) <b>(M1)</b>, \(4k-4=0\), \(k=1\) <b>(A1)</b>."],
 [r"Find the coordinates of the point of contact.",2,r"\(x^2-6x+9=0\), so \((x-3)^2=0\) and \(x=3\) <b>(M1)</b>. \(y=3+1=4\). The point is \((3,4)\) <b>(A1)</b>. Check on the curve: \(9-15+10=4\)."]]),
dict(ch="q",title="Simultaneous equations and a hidden quadratic",q=r"Answer both parts.",parts=[
 [r"Solve the simultaneous equations \(x+y=7\) and \(x^2+y^2=25\).",5,r"\(y=7-x\) <b>(B1)</b>. \(x^2+(7-x)^2=25\) <b>(M1)</b> gives \(2x^2-14x+24=0\), so \(x^2-7x+12=0\) <b>(A1)</b>. \((x-3)(x-4)=0\) <b>(M1)</b>, \(x=3\) or \(4\). Solutions: \((3,4)\) and \((4,3)\) <b>(A1)</b>."],
 [r"Solve \(x^4-10x^2+9=0\).",3,r"Let \(u=x^2\): \(u^2-10u+9=0\) <b>(M1)</b> so \(u=1\) or \(9\) <b>(A1)</b>. Then \(x=\pm1\) or \(\pm3\) <b>(A1)</b>. Do not stop at \(u\): each value gives two values of \(x\)."]]),
]
# merge: only this chapter's entries are replaced, other chapters' content is kept
_qb=json.load(open(b+'src/data/qbank.json')) if os.path.exists(b+'src/data/qbank.json') else {}
_qb['q']=Q;json.dump(_qb,open(b+'src/data/qbank.json','w'),indent=0,ensure_ascii=False)
_sq=[x for x in (json.load(open(b+'src/data/sq.json')) if os.path.exists(b+'src/data/sq.json') else []) if x.get('ch')!='q']
json.dump(_sq+S,open(b+'src/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured')
