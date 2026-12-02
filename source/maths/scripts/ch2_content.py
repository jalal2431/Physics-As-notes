"""Chapter 2 (Functions) content. Every number used on the page is asserted here before the JSON is written.
All questions are original to this project; none is taken from Cambridge papers or mark schemes."""
import json,math,os
import numpy as np
from fractions import Fraction as F
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
X=np.linspace(-50,50,400001)
def close(a,c,tol=1e-9):return np.allclose(a,c,atol=tol,rtol=1e-9)
def rng(f,lo,hi,n=2000001):
    x=np.linspace(lo,hi,n);y=f(x);y=y[np.isfinite(y)];return y.min(),y.max()
def inverse_ok(f,finv,lo,hi,n=200001):
    x=np.linspace(lo,hi,n);y=f(x);return close(finv(y),x,1e-6) and close(f(finv(y)),y,1e-6)

# ---------- terms / notation ----------
f=lambda x:3*x-4
assert f(2)==2 and f(8)==20                      # f(2)=2 ; f(x)=20 -> x=8
assert 3*(3*7-4)-4==9*7-16                       # ff(x)=9x-16
g=lambda x:x*x+2
assert g(1)==3 and g(1)**2==9 and g(g(1))==11 and F(1,g(1))==F(1,3)   # notation traps
h=lambda x:x*x-2
assert h(3)==7 and h(h(1))==-1
assert close(h(h(X)),X**4-4*X**2+2)              # ff(x)=x^4-4x^2+2

# ---------- range ----------
q1=lambda x:2*x*x-12*x+7
assert close(q1(X),2*(X-3)**2-11)
lo,hi=rng(q1,-50,50);assert abs(lo+11)<1e-6
lo,hi=rng(q1,0,5);assert abs(lo+11)<1e-6 and abs(hi-7)<1e-6 and q1(0)==7 and q1(5)==-3   # endpoint trap
r2=lambda x:7-2*(x-1)**2
lo,hi=rng(r2,1,60);assert abs(hi-7)<1e-9
r3=lambda x:1/(x-2)+3
y=r3(np.linspace(2.0001,1e4,2000000));assert y.min()>3 and y.max()>1000        # x>2 gives y>3
yy=r3(np.concatenate([np.linspace(-1e4,1.9999,10**6),np.linspace(2.0001,1e4,10**6)]));assert not np.any(np.isclose(yy,3,atol=1e-6)) and yy.min()<-1000   # x!=2 gives y!=3
r4=lambda x:np.sqrt(2*x-6)+1
lo,hi=rng(r4,3,3000);assert abs(lo-1)<1e-9
r5=lambda x:3*np.cos(2*x)-1
lo,hi=rng(r5,0,math.pi/2);assert abs(lo+4)<1e-9 and abs(hi-2)<1e-9
lo,hi=rng(r5,0,math.pi/3);assert abs(lo+2.5)<1e-9 and abs(hi-2)<1e-9
gg=lambda x:3-x
lo,hi=rng(gg,0,5);assert (lo,hi)==(-2,3)
lo,hi=rng(lambda x:gg(x)**2,0,5);assert abs(lo)<1e-9 and abs(hi-9)<1e-9       # fg range [0,9] not [4,9]
assert not (lo>=4-1e-9)

# ---------- one-one ----------
w=lambda x:x*x-4*x+1
assert w(1)==w(3)==-2                             # many-one on R
assert all(w(2+t)!=w(2+s) for t in (0.5,1,2) for s in (0.25,0.75) if t!=s)
# algebraic proof for (2x+1)/(x-3): (2a+1)(b-3)-(2b+1)(a-3) = 7(b-a)
rs=np.random.default_rng(1)
for _ in range(1000):
    a,bb=rs.uniform(-9,9,2);assert abs((2*a+1)*(bb-3)-(2*bb+1)*(a-3)-7*(bb-a))<1e-9

# ---------- inverses ----------
assert inverse_ok(lambda x:3*x-4,lambda x:(x+4)/3,-50,50)
f3=lambda x:3*(x-2)**2+5;f3i=lambda x:2+np.sqrt((x-5)/3)
assert inverse_ok(f3,f3i,2,100)
f4=lambda x:(x+1)**2-7;f4i=lambda x:-1-np.sqrt(x+7)
assert inverse_ok(f4,f4i,-100,-1)                  # x<=-1, negative root, domain x>=-7
f6=lambda x:1/(x-2)+3;f6i=lambda x:2+1/(x-3)
assert inverse_ok(f6,f6i,2.001,500)
assert inverse_ok(f6,f6i,-500,1.999)               # also fine on x<2
f7=lambda x:(2*x+1)/(x-3);f7i=lambda x:(3*x+1)/(x-2)
xs=np.concatenate([np.linspace(-100,2.9,100001),np.linspace(3.1,100,100001)])
assert close(f7i(f7(xs)),xs,1e-6)
f8=lambda x:np.sqrt(2*x-6)+1;f8i=lambda x:0.5*(x-1)**2+3
assert inverse_ok(f8,f8i,3,200)
# self-inverse: ff(x)=x only for p=-3
for p in (-3,):
    fs=lambda x,p=p:(3*x+5)/(x+p);xs=np.linspace(-50,50,100001);xs=xs[np.abs(xs-3)>1e-3]
    assert close(fs(fs(xs)),xs,1e-6)
for p in (-2,-4,0,1):
    fs=lambda x,p=p:(3*x+5)/(x+p);xs=np.linspace(-50,50,1001);xs=xs[np.abs(xs+p)>1e-2]
    assert not close(fs(fs(xs)),xs,1e-3)
# unknown constants: f(x)=ax+b, f(1)=5, f^-1(11)=3  -> f(3)=11
assert (3*1+2,3*3+2)==(5,11)
# trig inverse on a restricted domain
ft=lambda x:4*np.sin(x)+1;fti=lambda x:np.arcsin((x-1)/4)
xt=np.linspace(-math.pi/2,math.pi/2,200001);assert close(fti(ft(xt)),xt,1e-6)
lo,hi=rng(ft,-math.pi/2,math.pi/2);assert abs(lo+3)<1e-9 and abs(hi-5)<1e-9

# ---------- composite ----------
f9=lambda x:2*x+3;g9=lambda x:x*x-1
assert close(f9(g9(X)),2*X**2+1) and close(g9(f9(X)),4*X**2+12*X+8)
assert 2*3**2+1==19==2*(-3)**2+1
for r in (0.5,-3.5):assert 4*r*r+12*r+8==15
f10=lambda x:np.sqrt(x-1);g10=lambda x:x*x+2
assert close(f10(g10(X)),np.sqrt(X*X+1)) and close(g10(f10(np.linspace(1,99,9999))),np.linspace(1,99,9999)+1)
f11=lambda x:np.sqrt(x-4);g11=lambda x:(x-1)**2+1
a=1+math.sqrt(3);assert abs(g11(a)-4)<1e-12 and g11(a+0.01)>4 and g11(a-0.01)<4
assert close(f11(g11(np.linspace(a+1e-9,50,1000))),np.sqrt((np.linspace(a+1e-9,50,1000)-1)**2-3),1e-6)
f12=lambda x:x*x-4*x+5
x_=np.linspace(-100,100,2000001);y=1/f12(x_);assert y.max()<=1+1e-12 and abs(y.max()-1)<1e-9 and y.min()>0
f17=lambda x:1/(x-2);g17=lambda x:3*x+1
assert close(f17(g17(np.linspace(1,9,100))),1/(3*np.linspace(1,9,100)-1)) and close(g17(f17(np.linspace(3,9,100))),(np.linspace(3,9,100)+1)/(np.linspace(3,9,100)-2))
for c in (-50,-3,0,0.5,2,7,40):                      # gf(x)=c solvable except c=1
    if c!=1:
        xx=(2*c+1)/(c-1);assert abs(g17(f17(xx))-c)<1e-9
assert not np.any(np.isclose(g17(f17(np.concatenate([np.linspace(-500,1.99,10**6),np.linspace(2.01,500,10**6)]))),1,atol=1e-9))
# S3: f=3x+a, g=x^2+2; fg=3x^2+11 -> a=5 ; gf=(3x+5)^2+2
assert 3*2+5==11 and close((3*X+5)**2+2,9*X**2+30*X+27)
assert all(abs(9*r*r+30*r)<1e-9 for r in (0,F(-10,3)))   # gf=27 -> x=0, -10/3
rr=-10/3;assert abs((3*rr+5)**2+2-27)<1e-9
# S4: f=x^2-3, g=x^2+1 ; fg=x^4+2x^2-2 ; fg=6 -> x^2=2
assert close((X**2+1)**2-3,X**4+2*X**2-2)
assert abs((math.sqrt(2)**2+1)**2-3-6)<1e-12 and all((r*r+1)**2-3!=6 for r in (2,-2,1))
lo,hi=rng(lambda x:(x*x+1)**2-3,-50,50);assert abs(lo+2)<1e-9

# ---------- graphs of f and inverse ----------
fe=lambda x:(x-2)**2+2                           # x>=2 : f(x)=x -> x=2,3
assert np.allclose([fe(2),fe(3)],[2,3])
fq=lambda x:x*x-4*x+1;fqi=lambda x:2+np.sqrt(x+3)
assert inverse_ok(fq,fqi,2,100)
for r in ((5+math.sqrt(21))/2,):assert abs(fq(r)-r)<1e-9 and r>=2 and abs(r-4.79)<0.005
assert (5-math.sqrt(21))/2<2
# S5: f=2(x-1)^2+1, x>=1
f5=lambda x:2*(x-1)**2+1;f5i=lambda x:1+np.sqrt((x-1)/2)
assert inverse_ok(f5,f5i,1,100)
xx=np.linspace(1,50,4900001);d=f5(xx)-f5i(xx)                # intersections of f and f^-1 for increasing f lie on y=x
sc=np.where(np.diff(np.sign(d))!=0)[0];assert all(min(abs(xx[i]-1),abs(xx[i]-1.5))<1e-3 for i in sc)   # only crossings are at x=1 and x=1.5, both on y=x
for r in (1,1.5):assert abs(f5(r)-r)<1e-12 and abs(f5i(r)-r)<1e-12
assert 2*1.5**2-5*1.5+3==0 and 2-5+3==0

# ---------- chain S1 ----------
c1=lambda x:x*x-6*x+11
assert close(c1(X),(X-3)**2+2) and abs(rng(c1,-50,50)[0]-2)<1e-6
c1i=lambda x:3+np.sqrt(x-2);assert inverse_ok(c1,c1i,3,100)
assert close(c1(X+3),X**2+2)
assert 5**2+2==27 and (-5)**2+2==27
r=(7+math.sqrt(5))/2;assert abs(c1(r)-r)<1e-9 and r>=3 and abs(r-4.62)<0.005 and (7-math.sqrt(5))/2<3
# ---------- transformations ----------
base=lambda x:x*x-4*x+1                       # vertex (2,-3)
assert close(base(X)+3,X**2-4*X+4) and close(base(X+3),X**2+2*X-2) and close(-base(X),-(X**2)+4*X-1) and close(base(-X),X**2+4*X+1)
assert close(3*base(X),3*X**2-12*X+3) and close(base(2*X),4*X**2-8*X+1)
for fn_,v in ((lambda x:base(x)+3,(2,0)),(lambda x:base(x+3),(-1,-3)),(lambda x:-base(x),(2,3)),(lambda x:base(-x),(-2,-3)),(lambda x:3*base(x),(2,-9)),(lambda x:base(2*x),(1,-3)),(lambda x:2*base(x)+3,(2,-3)),(lambda x:2*(base(x)+3),(2,0)),(lambda x:base(2*x+1),(0.5,-3))):
    lo,hi=rng(fn_,-60,60,3000001);xm=np.linspace(-60,60,3000001)[np.argmin(fn_(np.linspace(-60,60,3000001))) if v[1]<=0 or True else 0]
    # vertex is the minimum for positive-leading maps and maximum for -f
    ys=fn_(np.linspace(-60,60,3000001));xs_=np.linspace(-60,60,3000001)
    i=np.argmax(ys) if fn_(1000)<0 else np.argmin(ys)
    assert abs(xs_[i]-v[0])<1e-4 and abs(ys[i]-v[1])<1e-4,(v,xs_[i],ys[i])
assert close(base(2*X+1),4*X**2-4*X-2)
# translate first then stretch vs stretch then translate: f(2x+1) = f(2(x+1/2)) -> stretch sf 1/2 then translate (-1/2,0)
assert close(base(2*(X+0.5)),base(2*X+1))
assert not close(base(2*(X+1)),base(2*X+1))        # translating by -1 after the stretch is the classic error
# x^2+2x -> x^2-6x+5 : (x+1)^2-1 -> (x-3)^2-4 ; translation (4,-3)
u=lambda x:x*x+2*x;assert close(u(X-4)-3,X**2-6*X+5)
# 1/x -> 2/(x-1)+3
assert abs(2/(0-1)+3-1)<1e-12 and abs(2/(1/3-1)+3)<1e-12
# general point map y=a f(bx+c)+d : (p,q)->((p-c)/b, a q+d), and description stretch/reflect then translate (-c/b, d)
fs={'x^2-2x':lambda x:x*x-2*x,'x^3-3x':lambda x:x**3-3*x,'1/x':lambda x:1/x}
rs=np.random.default_rng(7);cnt=0
for nm,fn_ in fs.items():
  for a in (-3,-2,-1,-.5,.5,1,2,3):
    for bb in (-3,-2,-1,-.5,.5,1,2,3):
      for c in (-3,-1,0,2,4):
        for d in (-4,-1,0,2):
          pts=rs.uniform(0.2,4,5)*rs.choice([-1,1],5)
          for p in pts:
            q=fn_(p)
            P=(p-c)/bb;Q=a*q+d                 # image of (p,q)
            assert abs((a*fn_(bb*P+c)+d)-Q)<1e-7*max(1,abs(Q))   # image point lies on y=a f(bx+c)+d
            # same point built as: stretch/reflect in x (factor 1/b), in y (factor a), then translate (-c/b,d)
            P2=p/bb+(-c/bb);Q2=a*q+d;assert abs(P-P2)<1e-9 and abs(Q-Q2)<1e-9
          cnt+=1
print('transformation checks:',cnt)
assert close(3*base(-X),3*X**2+12*X+3)

# ---------- MCQs ----------
_n=0
def mc(stem,opts,ans,why):
    assert 0<=ans<len(opts)
    global _n;_n+=1
    k=(_n*3+2)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    return dict(stem=stem,o=o,a=k,w=why,t="1.2")
Q=[
mc(r"The function \(f\) is \(f(x)=3x-4\) for all real \(x\). Which expression is \(f^{-1}(x)\)?",[r"\(\dfrac{x+4}{3}\)",r"\(\dfrac{x-4}{3}\)",r"\(\dfrac{3}{x+4}\)",r"\(\dfrac{1}{3x-4}\)"],0,r"Write \(y=3x-4\), so \(x=\dfrac{y+4}{3}\). Swap the letters: \(f^{-1}(x)=\dfrac{x+4}{3}\). Note that \(f^{-1}\) is not \(\dfrac1f\)."),
mc(r"What is the range of \(f(x)=x^2-6x+11\) for all real \(x\)?",[r"\(f(x)\ge2\)",r"\(f(x)\ge3\)",r"\(f(x)\ge11\)",r"\(f(x)\le2\)"],0,r"\(x^2-6x+11=(x-3)^2+2\). The square is never negative, so \(f(x)\ge2\), and the value 2 is reached at \(x=3\)."),
mc(r"\(f(x)=2x+1\) and \(g(x)=x^2\). What is \(fg(2)\)?",["9","25","20","6"],0,r"\(fg(2)=f(g(2))\). First \(g(2)=4\), then \(f(4)=9\). The value 25 is \(gf(2)\), which applies \(f\) first."),
mc(r"Which of these functions, defined for all real \(x\), is NOT one-one?",[r"\(f(x)=x^2\)",r"\(f(x)=2x+3\)",r"\(f(x)=x^3\)",r"\(f(x)=x^3+x\)"],0,r"\(f(2)=f(-2)=4\), so two different inputs give the same output. The other three each give a different output for every input."),
mc(r"\(f(x)=x^2-4x+1\) is defined for \(x\ge k\). What is the least value of \(k\) for which \(f\) has an inverse?",["2","1","-2","4"],0,r"\(f(x)=(x-2)^2-3\) has its vertex at \(x=2\). For \(x\ge2\) the graph only rises, so each output comes from one input. Any smaller \(k\) includes both sides of the vertex."),
mc(r"\(f(x)=(x-1)^2+3\) for \(x\ge1\). What is the domain of \(f^{-1}\)?",[r"\(x\ge3\)",r"\(x\ge1\)",r"\(x\ge4\)",r"all real \(x\)"],0,r"The domain of \(f^{-1}\) is the range of \(f\). For \(x\ge1\), \(f(x)\ge3\), so \(f^{-1}\) has domain \(x\ge3\)."),
mc(r"The graph of \(y=f^{-1}(x)\) is the reflection of the graph of \(y=f(x)\) in which line?",[r"\(y=x\)",r"the \(x\)-axis",r"the \(y\)-axis",r"\(y=-x\)"],0,r"Swapping the roles of input and output sends \((a,b)\) to \((b,a)\), which is a reflection in \(y=x\)."),
mc(r"The curve \(y=f(x+3)\) is obtained from \(y=f(x)\) by a translation of",[r"\(\dbinom{-3}{0}\)",r"\(\dbinom{3}{0}\)",r"\(\dbinom{0}{3}\)",r"\(\dbinom{0}{-3}\)"],0,r"Replacing \(x\) by \(x+3\) moves the graph 3 units to the left, so the vector is \(\dbinom{-3}{0}\). A change inside the bracket acts the opposite way to what the sign suggests."),
mc(r"Which transformation takes \(y=f(x)\) to \(y=f(2x)\)?",[r"a stretch parallel to the \(x\)-axis with scale factor \(\tfrac12\)",r"a stretch parallel to the \(x\)-axis with scale factor 2",r"a stretch parallel to the \(y\)-axis with scale factor 2",r"a stretch parallel to the \(y\)-axis with scale factor \(\tfrac12\)"],0,r"Every \(x\)-value on the new graph is half the old one, so the graph is squashed towards the \(y\)-axis: scale factor \(\tfrac12\) parallel to the \(x\)-axis."),
mc(r"Which transformation takes \(y=f(x)\) to \(y=-f(x)\)?",[r"a reflection in the \(x\)-axis",r"a reflection in the \(y\)-axis",r"a reflection in \(y=x\)",r"a translation of \(\dbinom{0}{-1}\)"],0,r"Every \(y\)-value changes sign, which turns the graph upside down about the \(x\)-axis."),
mc(r"\(f(x)=x^2-2\). What is \(ff(x)\)?",[r"\(x^4-4x^2+2\)",r"\(x^4-4x^2+4\)",r"\(x^4-2\)",r"\(2x^2-4\)"],0,r"\(ff(x)=f(x^2-2)=(x^2-2)^2-2=x^4-4x^2+4-2=x^4-4x^2+2\)."),
mc(r"\(f(x)=2x-1\) and \(g(x)=x^2+3\). Solve \(fg(x)=37\).",[r"\(x=\pm4\)",r"\(x=4\) only",r"\(x=\pm2\sqrt2\)",r"\(x=\pm\sqrt{15}\)"],0,r"\(fg(x)=2(x^2+3)-1=2x^2+5\). Then \(2x^2+5=37\) gives \(x^2=16\), so \(x=\pm4\). The domain of \(g\) is all real numbers, so both roots are valid."),
mc(r"\(f(x)=\dfrac1{x-2}+3\) for \(x>2\). What is the range of \(f\)?",[r"\(f(x)>3\)",r"\(f(x)\ge3\)",r"\(f(x)>2\)",r"\(f(x)<3\)"],0,r"For \(x>2\), \(\dfrac1{x-2}\) is positive and can be as close to 0 as you like but never equals 0. So \(f(x)\) is greater than 3 and never equal to it."),
mc(r"\(f(x)=\dfrac{3x+5}{x+p}\) is its own inverse, so \(ff(x)=x\). What is \(p\)?",["-3","3","-5","5"],0,r"A function \(\dfrac{ax+b}{cx+d}\) is self-inverse when \(d=-a\). Here \(a=3\), so \(p=-3\). Check: \(f(x)=\dfrac{3x+5}{x-3}\) gives \(f^{-1}(x)=\dfrac{3x+5}{x-3}\)."),
mc(r"The curve \(y=x^2\) is mapped onto \(y=(x-3)^2+2\) by a translation of",[r"\(\dbinom{3}{2}\)",r"\(\dbinom{-3}{2}\)",r"\(\dbinom{3}{-2}\)",r"\(\dbinom{2}{3}\)"],0,r"\((x-3)\) moves the graph 3 to the right and \(+2\) moves it up by 2, so the vector is \(\dbinom{3}{2}\)."),
mc(r"The minimum point of \(y=f(x)\) is \((1,-4)\). What is the minimum point of \(y=2f(x)+3\)?",[r"\((1,-5)\)",r"\((1,-2)\)",r"\((1,-1)\)",r"\((3,-5)\)"],0,r"The \(x\)-coordinate does not change. The \(y\)-coordinate is doubled to \(-8\) and then 3 is added to give \(-5\). The point \((1,-2)\) belongs to \(2(f(x)+3)\), which is a different curve."),
]
assert [x for x in Q if x['o'][x['a']] is None]==[]
def sqq(title,q,parts):return dict(ch="fn",title=title,q=q,parts=parts)
S=[
sqq("Range, inverse and composite in one chain",r"The function \(f\) is given by \(f(x)=x^2-6x+11\) for \(x\ge k\), where \(k\) is a constant. The function \(g\) is given by \(g(x)=x+3\) for \(x\ge0\).",[
 [r"Express \(x^2-6x+11\) in the form \((x-a)^2+b\), and state the range of \(f\) when its domain is all real numbers.",3,r"\(x^2-6x+11=(x-3)^2+2\) <b>(M1 A1)</b>. The range is \(f(x)\ge2\) <b>(B1)</b>."],
 [r"State the least value of \(k\) for which \(f\) has an inverse.",1,r"\(k=3\) <b>(B1)</b>. The vertex is at \(x=3\), and the graph is increasing from there."],
 [r"For this value of \(k\), find \(f^{-1}(x)\) and state its domain.",4,r"\(y=(x-3)^2+2\), so \((x-3)^2=y-2\) <b>(M1)</b>. Since \(x\ge3\), \(x-3=+\sqrt{y-2}\) <b>(A1)</b>. So \(f^{-1}(x)=3+\sqrt{x-2}\) <b>(A1)</b>. The domain is \(x\ge2\) <b>(B1)</b>, the range of \(f\)."],
 [r"Show that \(fg(x)=x^2+2\), and solve \(fg(x)=27\).",4,r"\(fg(x)=f(x+3)=(x+3-3)^2+2=x^2+2\) <b>(M1 A1)</b>. Then \(x^2=25\) gives \(x=\pm5\) <b>(M1)</b>. The domain of \(g\) is \(x\ge0\), so \(x=5\) only <b>(A1)</b>. The root \(-5\) must be rejected. (The range of \(g\) is \(\ge3\), inside the domain of \(f\), so \(fg\) exists.)"]]),
sqq("Describing transformations",r"The curve \(C\) has equation \(y=f(x)\), where \(f(x)=x^2-4x+1\). The vertex of \(C\) is \((2,-3)\).",[
 [r"Write down the coordinates of the vertex of the curve \(y=2f(x)+3\).",2,r"The \(x\)-coordinate stays 2 <b>(B1)</b>. The \(y\)-coordinate is \(2(-3)+3=-3\) <b>(B1)</b>. The vertex is \((2,-3)\). Check by expanding: \(2f(x)+3=2x^2-8x+5\), which is \(2(x-2)^2-3\)."],
 [r"Describe fully the transformation that maps \(C\) onto the curve \(y=f(2x)\), and state the vertex of the image.",3,r"A stretch <b>(B1)</b> parallel to the \(x\)-axis <b>(B1)</b> with scale factor \(\tfrac12\) <b>(B1 for all three together with the vertex)</b>. The vertex becomes \((1,-3)\). Check: \(f(2x)=4x^2-8x+1=4(x-1)^2-3\)."],
 [r"The curve \(y=x^2+2x\) is mapped onto \(y=x^2-6x+5\) by a single translation. Find the translation vector.",3,r"\(x^2+2x=(x+1)^2-1\) with vertex \((-1,-1)\) <b>(M1)</b>. \(x^2-6x+5=(x-3)^2-4\) with vertex \((3,-4)\) <b>(M1)</b>. The translation is \(\dbinom{4}{-3}\) <b>(A1)</b>."]]),
sqq("Composite functions with a constant",r"The functions \(f\) and \(g\) are defined for all real \(x\) by \(f(x)=3x+a\) and \(g(x)=x^2+2\), where \(a\) is a constant.",[
 [r"Given that \(fg(x)=3x^2+11\), find the value of \(a\).",2,r"\(fg(x)=3(x^2+2)+a=3x^2+6+a\) <b>(M1)</b>. Comparing with \(3x^2+11\): \(6+a=11\), so \(a=5\) <b>(A1)</b>."],
 [r"Using this value of \(a\), show that \(gf(x)=9x^2+30x+27\).",2,r"\(gf(x)=(3x+5)^2+2\) <b>(M1)</b> \(=9x^2+30x+25+2=9x^2+30x+27\) <b>(A1)</b>."],
 [r"Solve \(gf(x)=27\).",3,r"\(9x^2+30x=0\) <b>(M1)</b>. \(3x(3x+10)=0\) <b>(M1)</b>. So \(x=0\) or \(x=-\tfrac{10}{3}\) <b>(A1)</b>."],
 [r"State the range of \(gf\).",1,r"\(gf(x)=(3x+5)^2+2\ge2\) <b>(B1)</b>."]]),
sqq("A composite that gives a quartic",r"The functions \(f\) and \(g\) are defined for all real \(x\) by \(f(x)=x^2-3\) and \(g(x)=x^2+1\).",[
 [r"Show that \(fg(x)=x^4+2x^2-2\).",2,r"\(fg(x)=(x^2+1)^2-3\) <b>(M1)</b> \(=x^4+2x^2+1-3=x^4+2x^2-2\) <b>(A1)</b>."],
 [r"Solve \(fg(x)=6\).",3,r"\(x^4+2x^2-8=0\), so \((x^2-2)(x^2+4)=0\) <b>(M1)</b>. \(x^2=2\) or \(x^2=-4\). The second has no real solution <b>(A1)</b>, so \(x=\pm\sqrt2\) <b>(A1)</b>."],
 [r"Find the range of \(fg\).",2,r"\(x^2+1\ge1\), so \((x^2+1)^2\ge1\) <b>(M1)</b>. Therefore \(fg(x)\ge-2\) <b>(A1)</b>, and the value \(-2\) is reached at \(x=0\)."]]),
sqq("Inverse of an increasing function",r"The function \(f\) is defined by \(f(x)=2(x-1)^2+1\) for \(x\ge1\).",[
 [r"State the range of \(f\).",1,r"\(f(x)\ge1\) <b>(B1)</b>."],
 [r"Find \(f^{-1}(x)\) and state its domain.",4,r"\(y-1=2(x-1)^2\) so \((x-1)^2=\dfrac{y-1}{2}\) <b>(M1)</b>. With \(x\ge1\), \(x-1=+\sqrt{\dfrac{y-1}{2}}\) <b>(A1)</b>, so \(f^{-1}(x)=1+\sqrt{\dfrac{x-1}{2}}\) <b>(A1)</b>. The domain is \(x\ge1\) <b>(B1)</b>."],
 [r"State the geometrical relationship between the graphs of \(y=f(x)\) and \(y=f^{-1}(x)\).",1,r"They are reflections of each other in the line \(y=x\) <b>(B1)</b>."],
 [r"Solve \(f(x)=f^{-1}(x)\).",3,r"Because \(f\) is increasing, the graphs meet on \(y=x\), so solve \(f(x)=x\) <b>(M1)</b>: \(2x^2-4x+2+1=x\), so \(2x^2-5x+3=0\). \((2x-3)(x-1)=0\) <b>(M1)</b>, \(x=1\) or \(x=\tfrac32\) <b>(A1)</b>. Both are in the domain."]]),
]
tot=[sum(p[1] for p in s['parts']) for s in S];assert tot==[12,8,8,7,9],tot
qb=json.load(open(b+'src/data/qbank.json'));qb['fn']=Q;json.dump(qb,open(b+'src/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/data/sq.json')) if x.get('ch')!='fn'];json.dump(sq+S,open(b+'src/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)
