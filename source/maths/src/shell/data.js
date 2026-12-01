const FORMULAS=[
{ch:'q',name:'Completed square form',eq:'\\(ax^2+bx+c=a\\left(x+\\dfrac{b}{2a}\\right)^2+c-\\dfrac{b^2}{4a}\\)',sym:'a, b, c are the coefficients; a is not 0.',units:'None',cond:'a is not 0. Works for every quadratic.',use:'You need the vertex, the least or greatest value, or a sketch.',mistake:'Forgetting to multiply the number that you add inside the bracket by a when a is not 1.'},
{ch:'q',name:'Vertex of a parabola',eq:'\\(\\left(-\\dfrac{b}{2a},\\ c-\\dfrac{b^2}{4a}\\right)\\)',sym:'Vertex (turning point) of y = ax² + bx + c.',units:'Coordinates',cond:'a > 0: least value at the vertex. a < 0: greatest value at the vertex.',use:'Least or greatest value, line of symmetry x = −b/2a.',mistake:'Reading the sign of the x-coordinate wrongly: (x − 3)² gives x = +3.'},
{ch:'q',name:'Quadratic formula',eq:'\\(x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)',sym:'Roots of ax² + bx + c = 0.',units:'None',cond:'Real roots exist only if b² − 4ac ≥ 0.',use:'The quadratic does not factorise easily, or you need decimal or surd answers.',mistake:'Writing −b ± √b² − 4ac with the root covering only b², or dividing only part of the numerator by 2a.'},
{ch:'q',name:'Discriminant and nature of roots',eq:'\\(\\Delta=b^2-4ac\\)',sym:'Δ > 0: two distinct real roots. Δ = 0: one repeated real root. Δ < 0: no real roots.',units:'None',cond:'Real coefficients.',use:'Conditions on a constant k, tangents, number of intersections, and whether a quadratic is always positive.',mistake:'Using Δ ≥ 0 when the question says two distinct roots (that needs Δ > 0).'},
{ch:'q',name:'Line meets curve: condition for tangent',eq:'\\(\\text{substitute, rearrange to }ax^2+bx+c=0,\\ \\text{then }b^2-4ac=0\\)',sym:'Tangent: the line touches the curve at one point.',units:'None',cond:'Line and a quadratic curve.',use:'Finding a constant so that a line is a tangent, or how many points a line shares with a curve.',mistake:'Not moving every term to one side before reading off a, b and c.'},
{ch:'q',name:'Inequality from the graph',eq:'\\(a>0:\\ f(x)<0\\text{ between the roots},\\ f(x)>0\\text{ outside}\\)',sym:'Roots α < β of f(x) = ax² + bx + c.',units:'None',cond:'For a < 0 the pattern reverses.',use:'Solving quadratic inequalities after finding the roots.',mistake:'Writing x < −3 or x > 5 as one combined inequality such as −3 > x > 5.'},
];
const DEFS=[
{ch:'q',term:'Completing the square',def:'Rewriting ax² + bx + c in the form a(x + p)² + q, where p and q are constants.',note:'The vertex of the graph is then (−p, q).'},
{ch:'q',term:'Vertex (turning point) of a parabola',def:'The point where the graph of a quadratic changes direction. It is the lowest point if a > 0 and the highest point if a < 0.',note:'It lies on the line of symmetry x = −b/2a.'},
{ch:'q',term:'Root of an equation',def:'A value of x that makes the equation true, for example a value where f(x) = 0.',note:'On a graph, real roots are where the curve crosses or touches the x-axis.'},
{ch:'q',term:'Discriminant',def:'The expression b² − 4ac for the quadratic ax² + bx + c. Its sign tells you how many real roots there are.',note:'It is the part under the square root in the quadratic formula.'},
{ch:'q',term:'Repeated root',def:'A root that occurs twice, which happens when the discriminant is zero. The graph touches the x-axis at its vertex.',note:'Also called equal roots.'},
{ch:'q',term:'Tangent to a curve',def:'A straight line that touches a curve at one point without crossing it there. For a line and a quadratic curve, the combined equation has a repeated root.',note:'Δ = 0 after substitution.'},
{ch:'q',term:'Quadratic in disguise',def:'An equation that becomes an ordinary quadratic when a substitution is made, such as u = x² in x⁴ − 5x² + 4 = 0.',note:'Always convert back to x at the end.'},
];
const REARR={'Completed square form':'x = −b/2a ± √(…) comes from setting the bracket equal to a square root.','Vertex':'Line of symmetry: x = −b/2a.','Quadratic formula':'Derived by completing the square on ax² + bx + c = 0.','Discriminant':'Condition for equal roots: b² = 4ac.'};
const SOURCES=[
['Notes and worked examples','Written for this site from the Cambridge 9709 syllabus content. Every worked answer was checked by calculation.'],
['Practice questions marked "original"','Written for this site. They are not Cambridge questions. The M, A and B mark labels follow a common convention but are my own, not an official mark scheme.'],
['Cambridge past papers and mark schemes','Not reproduced here. Use Cambridge\'s own website and your teacher, and log your attempts in this tab.'],
];
