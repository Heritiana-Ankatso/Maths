/* Lessons of one track. Format: see content/AUTHORING.md */
export default [
{ id: 'sat-quadratics', track: 'sat', lab: 'parabola', en: {
  title: 'Quadratics: solutions, vertex and the discriminant', level: 'Advanced Math',
  observe: `<p>Vary $a$, $b$ and $c$. Count how many times the curve crosses the horizontal axis, and watch the discriminant. Try $a=1$, $b=-6$ and change $c$ from $-6$ to 6.</p>`,
  conjecture: `<ul><li>When does the curve never touch the $x$-axis?</li><li>When does it touch it at exactly one point?</li><li>If $a>0$, is the vertex the highest or the lowest point?</li></ul>`,
  formalise: `<div class="thm"><p>For $ax^{2}+bx+c=0$ with $a\\ne 0$: if $b^{2}-4ac>0$ there are 2 real solutions, if $=0$ there is 1, if $<0$ there are none. The vertex is at $x=-\\dfrac{b}{2a}$; it is the minimum if $a>0$ and the maximum if $a<0$. If the roots are $p$ and $q$, the vertex is at $x=\\dfrac{p+q}{2}$.</p></div>
<p><b>Why it works.</b> Complete the square:</p>$$ax^{2}+bx+c=a(x+\\frac{b}{2a})^{2}+(c-\\frac{b^{2}}{4a})\\,.$$<p>The squared part is never negative and is 0 only at $x=-\\dfrac{b}{2a}$, which is therefore the vertex. The equation equals 0 when $(x+\\frac{b}{2a})^{2}=\\dfrac{b^{2}-4ac}{4a^{2}}$: a square equals a negative number for no real $x$, zero for one $x$, and a positive number for two.</p>
<p><b>Test strategy.</b> Factored form $a(x-p)(x-q)$ shows the zeros; vertex form $a(x-h)^{2}+k$ shows the extreme value $k$. Pick the form that shows what the question asks for, and plug a value back in to check.</p>`,
  practice: [
  { q: `<p><b>1.</b> The equation $x^{2}-8x+c=0$, where $c$ is a constant, has exactly one solution. What is the value of $c$?</p>`,
    a: `<p>Exactly one solution means the discriminant is 0: $(-8)^{2}-4(1)c=64-4c=0$, so <b>$c=16$</b>. Check: $x^{2}-8x+16=(x-4)^{2}$.</p>` },
  { q: `<p><b>2.</b> Which expression is equivalent to $x^{2}-6x+5$, and shows the minimum value of the function?<br>A) $(x-3)^{2}+5$ &nbsp; B) $(x-3)^{2}-4$ &nbsp; C) $(x+3)^{2}-4$ &nbsp; D) $(x-6)^{2}+5$</p>`,
    a: `<p>Complete the square:</p>$$\\begin{aligned}
x^{2}-6x+5 &=(x-3)^{2}-9+5 \\\\
&=(x-3)^{2}-4
\\end{aligned}\\,.$$<p><b>Choice B.</b> The minimum value is $-4$, at $x=3$. (Check: expanding B gives $x^{2}-6x+9-4$ ✓; A would give $x^{2}-6x+14$.)</p>` },
  { q: `<p><b>3.</b> The function $f(x)=-2(x-1)(x+3)$ has a maximum value. What is it?</p>`,
    a: `<p>The zeros are 1 and $-3$, so the vertex is at $x=\\dfrac{1+(-3)}{2}=-1$. $f(-1)=-2(-2)(2)=\\boldsymbol{8}$.</p>` },
  { q: `<p><b>4.</b> The system $y=x^{2}-4x+7$ and $y=2x+k$ has no real solution. Which could be the value of $k$?<br>A) $-5$ &nbsp; B) $-2$ &nbsp; C) 0 &nbsp; D) 3</p>`,
    a: `<p>Set the expressions equal: $x^{2}-6x+7-k=0$. No real solution means the discriminant is negative: $36-4(7-k)=8+4k<0$, so $k<-2$. Only <b>A) $-5$</b> works. ($k=-2$ gives discriminant 0, one solution, so B is wrong.)</p>` }
  ]
} },
{ id: 'sat-linear-systems', track: 'sat', lab: 'intl-linsys', en: {
  title: 'Systems of linear equations', level: 'Algebra',
  observe: `<p>Two lines, two equations. The green point is the solution of the system. Change the gradients and intercepts. Find settings with no solution, and settings with infinitely many.</p>`,
  conjecture: `<ul><li>What must be true about the gradients for the lines to cross exactly once?</li><li>What must be true about the gradients and intercepts when the lines never meet? When they are identical?</li><li>On the test, how could you recognise “no solution” or “infinitely many” just by comparing the equations?</li></ul>`,
  formalise: `<div class="thm"><p>For the system $y=m_{1}x+c_{1}$ and $y=m_{2}x+c_{2}$: if $m_{1}\\ne m_{2}$ there is exactly one solution, $x=\\dfrac{c_{2}-c_{1}}{m_{1}-m_{2}}$. If $m_{1}=m_{2}$ and $c_{1}\\ne c_{2}$ there is no solution. If $m_{1}=m_{2}$ and $c_{1}=c_{2}$ there are infinitely many.</p></div>
<p><b>Proof.</b> A solution needs $m_{1}x+c_{1}=m_{2}x+c_{2}$, i.e. $(m_{1}-m_{2})x=c_{2}-c_{1}$. If $m_{1}\\ne m_{2}$ we divide and get one $x$ (then $y$ follows). If $m_{1}=m_{2}$ the left side is 0 for every $x$: the equation reads $0=c_{2}-c_{1}$, which is false when $c_{1}\\ne c_{2}$ (no $x$ works) and true for all $x$ when $c_{1}=c_{2}$. ∎</p>
<p><b>Fast rule for $ax+by=e$ forms.</b> If one equation is a multiple of the other (all three numbers scaled by the same factor) there are infinitely many solutions. If the left sides are multiples but the right sides are not, there is no solution.</p>
<p><b>Strategies.</b> Elimination (add or subtract to cancel a variable) and substitution are both fine; use the calculator’s graph intersection to check.</p>`,
  practice: [
  { q: `<p><b>1.</b> For the system $x+y=10$ and $2x-y=5$, what is the value of $x$?</p>`,
    a: `<p>Add the equations: $3x=15$, so <b>$x=5$</b> (and $y=5$).</p>` },
  { q: `<p><b>2.</b> The system $3x+ky=7$ and $6x+8y=14$ has infinitely many solutions. What is $k$?</p>`,
    a: `<p>The second equation must be twice the first:</p>$$\\begin{aligned}
2(3x+ky)=6x+2ky=6x+8y \\\\
&\\Rightarrow 2k=8 \\\\
&\\Rightarrow\\boldsymbol{k=4}
\\,.
\\end{aligned}$$<p>Right sides: $2\\times 7=14$ ✓.</p>` },
  { q: `<p><b>3.</b> The system $y=-2x+5$ and $4x+2y=c$ has infinitely many solutions. What is $c$?</p>`,
    a: `<p>Rewrite the second: $2y=-4x+c$, so $y=-2x+\\dfrac{c}{2}$. The gradients already match; the lines coincide when $\\dfrac{c}{2}=5$, so <b>$c=10$</b>. (For any other $c$ the lines are parallel: no solution.)</p>` },
  { q: `<p><b>4.</b> A gym charges a one-time joining fee plus a fixed monthly fee. After 3 months the total paid is &#36;190, and after 7 months it is &#36;330. What is the joining fee, in dollars?</p>`,
    a: `<p>$\\text{Total}=f+m\\cdot\\text{months}$. Subtract: $4m=330-190=140$, so $m=35$. Then</p>$$\\begin{aligned}
f &=190-3(35) \\\\
&=190-105 \\\\
&=\\boldsymbol{85}
\\,.
\\end{aligned}$$<p>Check: $85+7(35)=330$ ✓.</p>` },
  { q: `<p><b>5.</b> A shop sold 60 notebooks. Regular ones cost &#36;3 each and premium ones &#36;5 each, and total sales were &#36;230. How many premium notebooks were sold?</p>`,
    a: `<p>Let $r$ regular and $p$ premium: $r+p=60$, $3r+5p=230$. Substituting $r=60-p$:</p>$$\\begin{aligned}
180-3p+5p=230 &\\Rightarrow 2p=50 \\\\
&\\Rightarrow\\boldsymbol{p=25}
\\,.
\\end{aligned}$$<p>Check:</p>$$\\begin{aligned}
35(3)+25(5) &=105+125 \\\\
&=230
\\end{aligned}$$<p>✓.</p>` }
  ]
} },
{ id: 'sat-exponential', track: 'sat', lab: 'intl-exp', en: {
  title: 'Exponential growth and decay', level: 'Advanced Math',
  observe: `<p>The curve is $y=a\\cdot b^{x}$. Set $a=1$ and $b=1.5$, then read the percent change for each step in the readout. Try $b=0.5$ and $b=2$. Use $a$ to change the starting value.</p>`,
  conjecture: `<ul><li>How is the growth factor $b$ related to a percent increase? To a percent decrease?</li><li>What does $a$ represent in a real-world situation?</li><li>If $b=2$, what happens after 3 steps? After 10?</li></ul>`,
  formalise: `<div class="thm"><p>A quantity that starts at $a$ and changes by a fixed percent $r$ (as a decimal) per period satisfies $f(t)=a(1+r)^{t}$ (growth if $r>0$, decay if $r<0$), where $t$ counts periods. If a quantity is multiplied by $b$ every $p$ periods, $f(t)=ab^{\\frac{t}{p}}$.</p></div>
<p><b>Why.</b> One period multiplies the amount by $1+r$:</p>$$\\begin{aligned}
\\text{new} &=\\text{old}+r\\times\\text{old} \\\\
&=(1+r)\\times\\text{old}
\\,.
\\end{aligned}$$<p>After $t$ periods you have multiplied $t$ times:</p>$$a(1+r)(1+r)\\cdots(1+r)=a(1+r)^{t}\\,.$$<p>For “every $p$ periods”, the number of completed blocks is $\\dfrac{t}{p}$.</p>
<p><b>Reading the form.</b> In $a\\cdot b^{\\frac{t}{p}}$, $a$ is the initial amount, $b$ the factor per block, and $p$ the block length (for a half-life, $b=\\tfrac12$ and $p=$ the half-life). Rewriting: $a\\cdot b^{t}=a\\cdot(b^{2})^{\\frac{t}{2}}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> A town has 50,000 people and its population grows 4% per year. Which function gives the population after $t$ years, and what is the population after 3 years, to the nearest person?<br>A) $50{,}000(0.04)^{t}$ &nbsp; B) $50{,}000+1.04^{t}$ &nbsp; C) $50{,}000(1.04)^{t}$ &nbsp; D) $50{,}000(1.4)^{t}$</p>`,
    a: `<p>A 4% increase multiplies by 1.04 each year, so the function is <b>C) $50{,}000(1.04)^{t}$</b>. After 3 years:</p>$$\\begin{aligned}
50{,}000\\times 1.04^{3} &=50{,}000\\times 1.124864 \\\\
&=56{,}243.2 \\\\
&\\approx \\boldsymbol{56{,}243}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>2.</b> A car bought for &#36;24,000 loses 15% of its value each year. What is its value after 2 years, in dollars?</p>`,
    a: `<p>Each year multiplies by 0.85:</p>$$\\begin{aligned}
24{,}000\\times 0.85^{2} &=24{,}000\\times 0.7225 \\\\
&= \\boldsymbol{17{,}340}
\\,.
\\end{aligned}$$<p>(Note: two losses of 15% do not make a 30% loss.)</p>` },
  { q: `<p><b>3.</b> A culture of bacteria is described by $P(t)=800\\cdot 2^{\\frac{t}{3}}$, where $t$ is in hours. (a) How long does it take for $P$ to double? (b) By what factor does $P$ increase every 9 hours?</p>`,
    a: `<p>(a) The exponent $\\dfrac{t}{3}$ increases by 1 every 3 hours, and each $+1$ multiplies by 2: it doubles every <b>3 hours</b>.</p><p>(b) 9 hours is 3 blocks of 3 hours: $2^{3}=\\boldsymbol{8}$. (Check: $\\dfrac{P(9)}{P(0)}=2^{3}=8$.)</p>` },
  { q: `<p><b>4.</b> Which function is equivalent to $f(t)=100(1.2)^{t}$, where $t$ is in years, and shows the growth factor for each 2-year period?<br>A) $100(2.4)^{\\frac{t}{2}}$ &nbsp; B) $100(1.44)^{\\frac{t}{2}}$ &nbsp; C) $100(1.44)^{2t}$ &nbsp; D) $100(1.1)^{\\frac{t}{2}}$</p>`,
    a: `$$\\begin{aligned}
(1.2)^{t} &=((1.2)^{2})^{\\frac{t}{2}} \\\\
&=(1.44)^{\\frac{t}{2}}
\\end{aligned}\\,.$$<p><b>Choice B.</b> It means that the quantity grows by 44% every 2 years.</p>` },
  { q: `<p><b>5.</b> A culture starts with 500 cells and doubles every 20 minutes. How many cells are there after 2 hours?</p>`,
    a: `<p>2 hours $=120$ minutes $=6$ blocks of 20 minutes, so 6 doublings:</p>$$\\begin{aligned}
500\\times 2^{6} &=500\\times 64 \\\\
&=\\boldsymbol{32{,}000}
\\,.
\\end{aligned}$$` }
  ]
} },
{ id: 'sat-scatter', track: 'sat', lab: 'intl-scatter', en: {
  title: 'Scatter plots and lines of best fit', level: 'Problem-Solving and Data Analysis',
  observe: `<p>Each point is one student: hours of revision (horizontal) and test score (vertical). Move the gradient and intercept sliders to make the line follow the points. The orange segments are the residuals. Watch the sum of squared residuals: make it as small as you can, then press “Best fit”.</p>`,
  conjecture: `<ul><li>What does the gradient mean for a student? What does the intercept mean?</li><li>Does the best line pass through every point? Through which special point does it pass (think about the average hours and the average score)?</li><li>Starting from the best-fit line, if you move it up by 1, does the sum of squared residuals go up or down? Why?</li></ul>`,
  formalise: `<div class="thm"><p>The least-squares line $y=mx+c$ for data $(x_{i},y_{i})$, provided the $x_{i}$ are not all equal, has gradient $m=\\dfrac{\\sum(x_{i}-\\bar{x})(y_{i}-\\bar{y})}{\\sum(x_{i}-\\bar{x})^{2}}$ and intercept $c=\\bar{y}-m\\bar{x}$. So the line passes through the point of averages $(\\bar{x},\\bar{y})$.</p></div>
<p><b>Proof.</b> Minimise $S=\\sum(y_{i}-mx_{i}-c)^{2}$. Write the residual as $(y_{i}-\\bar{y})-m(x_{i}-\\bar{x})-d$, where $d=c-(\\bar{y}-m\\bar{x})$. Expanding, the cross terms with $d$ vanish because $\\sum(y_{i}-\\bar{y})=0=\\sum(x_{i}-\\bar{x})$, leaving</p>$$S=\\sum((y_{i}-\\bar{y})-m(x_{i}-\\bar{x}))^{2}+nd^{2}\\,.$$<p>The last term is smallest (zero) when $d=0$, i.e. $c=\\bar{y}-m\\bar{x}$. The first term is a quadratic in $m$, $S_{yy}-2mS_{xy}+m^{2}S_{xx}$, minimised at $m=\\dfrac{S_{xy}}{S_{xx}}$ (vertex of a parabola). ∎</p>
<p><b>Reading models.</b> The gradient is the predicted change in $y$ per 1 unit of $x$; the intercept is the prediction at $x=0$ (may be meaningless). A residual $=\\text{actual}-\\text{predicted}$. Predicting outside the range of the data (extrapolation) is unreliable. Correlation does not show cause.</p>`,
  practice: [
  { q: `<p><b>1.</b> A line of best fit for score $y$ against hours $x$ is $y=4.2x+35$. (a) Interpret the number 4.2. (b) What score does the model predict for 8 hours?</p>`,
    a: `<p>(a) For each additional hour of revision the model predicts the score to be <b>4.2 points higher</b>. (b)</p>$$\\begin{aligned}
4.2(8)+35 &=33.6+35 \\\\
&=\\boldsymbol{68.6}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>2.</b> For the model $y=4.2x+35$, a student who revised 7 hours scored 64. What is the residual for this student?</p>`,
    a: `$$\\begin{aligned}
\\text{Predicted} &=4.2(7)+35 \\\\
&=64.4
\\,.
\\end{aligned}$$$$\\begin{aligned}
\\text{Residual} &=\\text{actual}-\\text{predicted} \\\\
&=64-64.4 \\\\
&=\\boldsymbol{-0.4}
\\,.
\\end{aligned}$$<p>The negative sign means the student scored slightly below the prediction.</p>` },
  { q: `<p><b>3.</b> A line of best fit passes through (2, 50) and (6, 70). What score does it predict at $x=10$?</p>`,
    a: `<p>Gradient $=\\dfrac{70-50}{6-2}=5$. Intercept: $50=5(2)+c\\Rightarrow c=40$. So $y=5x+40$ and at $x=10$: <b>90</b>. (Quicker: from $x=6$ to 10 is 4 more, $4\\times 5=20$ more: $70+20=90$.)</p>` },
  { q: `<p><b>4.</b> A least-squares line is $y=2x+5$ and the mean of the $x$-values is 10. What is the mean of the $y$-values?</p>`,
    a: `<p>The least-squares line passes through $(\\bar{x},\\bar{y})$, so $\\bar{y}=2(10)+5=\\boldsymbol{25}$.</p>` }
  ]
} },
{ id: 'sat-statistics', track: 'sat', lab: 'intl-dots', en: {
  title: 'Mean, median and spread', level: 'Problem-Solving and Data Analysis',
  observe: `<p>Ten data values are shown as dots on a number line. Drag a dot (or use the arrow keys). Watch the mean (green dashed line), the median (orange dotted line), the range and the standard deviation. Drag the largest value far to the right, then drag it back. Next, move the dots so that all values are close together.</p>`,
  conjecture: `<ul><li>Which of the mean and the median moves more when one value becomes very large?</li><li>What happens to the standard deviation when the values are clustered? When they are spread?</li><li>If you add 5 to every value, what happens to the mean and to the standard deviation? What if you double every value?</li></ul>`,
  formalise: `<div class="thm"><p>Let data have mean $\\bar{x}$ and population standard deviation $s$. Then for the data $kx+b$: the mean is $k\\bar{x}+b$, the standard deviation is $\\lvert k\\rvert s$. The mean is the value $c$ that minimises $\\sum(x_{i}-c)^{2}$; the median is not changed by a single extreme value but the mean is.</p></div>
<p><b>Proof.</b> Mean of $kx_{i}+b$ is $\\dfrac{\\sum(kx_{i}+b)}{n}=k\\bar{x}+b$. Each deviation becomes</p>$$(kx_{i}+b)-(k\\bar{x}+b)=k(x_{i}-\\bar{x})\\,,$$<p>so the squared deviations are multiplied by $k^{2}$ and the standard deviation by $\\lvert k\\rvert $. For the minimising property:</p>$$\\sum(x_{i}-c)^{2}=\\sum(x_{i}-\\bar{x})^{2}+n(\\bar{x}-c)^{2}$$<p>(the cross term vanishes because $\\sum(x_{i}-\\bar{x})=0$), which is smallest when $c=\\bar{x}$. ∎</p>
<p><b>On the test.</b> “Standard deviation” questions are about comparison: the set whose values are farther from the mean has the larger standard deviation. Sum problems: $\\text{total}=\\text{mean}\\times\\text{count}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> A data set is 3, 5, 5, 6, 7, 7, 8, 9, 10, 10. (a) Find the mean and the median. (b) One of the 10s is replaced by 40. Find the new mean and new median.</p>`,
    a: `<p>(a) Sum $=70$, so the mean is $\\dfrac{70}{10}=\\boldsymbol{7}$. The 5th and 6th values are 7 and 7: median <b>7</b>.</p><p>(b) The sum becomes 100, mean <b>10</b>. Sorted: 3, 5, 5, 6, 7, 7, 8, 9, 10, 40; the median is still <b>7</b>. The mean changed by 3, the median not at all.</p>` },
  { q: `<p><b>2.</b> Data set A is 10, 20, 30, 40, 50. Data set B is 28, 29, 30, 31, 32. Which statement is true?<br>A) A has the greater standard deviation. &nbsp; B) B has the greater standard deviation. &nbsp; C) They are equal because the means are equal. &nbsp; D) It cannot be determined.</p>`,
    a: `<p>Both have mean 30, but A’s values are farther from 30 (deviations $\\pm 10$, $\\pm 20$ versus $\\pm 1$, $\\pm 2$). <b>A</b> has the greater standard deviation. (Population SDs: A $=\\sqrt{200}\\approx 14.1$, B $=\\sqrt{2}\\approx 1.4$.)</p>` },
  { q: `<p><b>3.</b> The mean of 5 numbers is 12. A sixth number, 24, is added. What is the mean of the six numbers?</p>`,
    a: `<p>The total of the first five is $5\\times 12=60$. New total 84 over 6 numbers: $\\dfrac{84}{6}=\\boldsymbol{14}$.</p>` },
  { q: `<p><b>4.</b> The mean of four numbers is 15. Three of them are 10, 12 and 20. What is the fourth?</p>`,
    a: `<p>$\\text{Total}=4\\times 15=60$. The three known add to 42. The fourth is $60-42=\\boldsymbol{18}$.</p>` },
  { q: `<p><b>5.</b> A data set has mean 6 and standard deviation 2. Each value is multiplied by 3 and then 2 is added. What are the new mean and standard deviation?</p>`,
    a: `<p>Mean: $3(6)+2=\\boldsymbol{20}$. Standard deviation: $\\lvert 3\\rvert \\times 2=\\boldsymbol{6}$ (adding 2 shifts every value and does not change the spread).</p>` }
  ]
} },
{ id: 'sat-circles', track: 'sat', lab: 'intl-circle', en: {
  title: 'Circles in the coordinate plane', level: 'Geometry and Trigonometry',
  observe: `<p>Change the centre $(h,k)$ and the radius $r$. The readout gives the equation of the circle. Then use the line sliders and see when the line touches the circle.</p>`,
  conjecture: `<ul><li>How do $h$, $k$ and $r$ appear in the equation? Watch the signs!</li><li>What is the radius if the equation says $=25$?</li><li>For a tangent line, how is the distance from the centre related to $r$?</li></ul>`,
  formalise: `<div class="thm"><p>The circle with centre $(h,k)$ and radius $r$ is $(x-h)^{2}+(y-k)^{2}=r^{2}$. A point is inside the circle if $(x-h)^{2}+(y-k)^{2}<r^{2}$, on it if equal, outside if greater.</p></div>
<p><b>Why.</b> By the Pythagorean (distance) formula, the distance from $(x,y)$ to the centre is $\\sqrt{(x-h)^{2}+(y-k)^{2}}$. The point is on the circle exactly when this equals $r$; squaring gives the equation. <b>Completing the square</b> turns $x^{2}+y^{2}+Dx+Ey+F=0$ into this form: add $(\\frac{D}{2})^{2}$ and $(\\frac{E}{2})^{2}$ to both sides.</p>
<p><b>Tangent line.</b> A line is tangent when it meets the circle at exactly one point; the radius to that point is perpendicular to the line. Substituting the line into the circle’s equation gives a quadratic; the tangent case has discriminant 0.</p>`,
  practice: [
  { q: `<p><b>1.</b> The equation $x^{2}+y^{2}-4x+6y-12=0$ defines a circle in the $xy$-plane. What are the centre and the radius?</p>`,
    a: `<p>Group and complete the squares:</p>$$\\begin{aligned}
(x^{2}-4x+4)+(y^{2}+6y+9) \\\\
&=12+4+9 \\\\
&=25
\\end{aligned}\\,.$$<p>So $(x-2)^{2}+(y+3)^{2}=25$: centre <b>$(2,-3)$</b>, radius <b>5</b>.</p>` },
  { q: `<p><b>2.</b> A circle has centre $(-2,5)$ and passes through the point (1, 9). Which equation represents the circle?<br>A) $(x+2)^{2}+(y-5)^{2}=5$ &nbsp; B) $(x-2)^{2}+(y+5)^{2}=25$ &nbsp; C) $(x+2)^{2}+(y-5)^{2}=25$ &nbsp; D) $(x-1)^{2}+(y-9)^{2}=25$</p>`,
    a: `<p>The radius is the distance from the centre to (1, 9):</p>$$\\begin{aligned}
\\sqrt{(1+2)^{2}+(9-5)^{2}} &=\\sqrt{9+16} \\\\
&=5
\\,,
\\end{aligned}$$<p>so $r^{2}=25$. With centre $(-2,5)$: $(x+2)^{2}+(y-5)^{2}=25$. <b>Choice C.</b></p>` },
  { q: `<p><b>3.</b> The line $y=x+k$, with $k>0$, is tangent to the circle $x^{2}+y^{2}=18$. What is $k$?</p>`,
    a: `<p>Substitute:</p>$$\\begin{aligned}
x^{2}+(x+k)^{2}=18 &\\Rightarrow 2x^{2}+2kx+k^{2}-18=0
\\,.
\\end{aligned}$$<p>Tangent means discriminant 0:</p>$$\\begin{aligned}
4k^{2}-8(k^{2}-18)=144-4k^{2}=0 \\\\
&\\Rightarrow k^{2}=36 \\\\
&\\Rightarrow \\boldsymbol{k=6}
\\,.
\\end{aligned}$$<p>(Check with distance: $\\dfrac{\\lvert k\\rvert }{\\sqrt{2}}=\\sqrt{18}=3\\sqrt{2}\\Rightarrow k=6$ ✓.)</p>` },
  { q: `<p><b>4.</b> Is the point $(4,-1)$ inside, on, or outside the circle $(x-1)^{2}+(y+5)^{2}=30$?</p>`,
    a: `$$\\begin{aligned}
(4-1)^{2}+(-1+5)^{2} &=9+16 \\\\
&=25
\\,,
\\end{aligned}$$<p>which is less than 30. So the point is <b>inside</b> the circle.</p>` },
  { q: `<p><b>5.</b> A circle has equation $x^{2}+y^{2}+10x-2y+10=0$. What is its area, in terms of $\\pi$?</p>`,
    a: `<p>Complete the squares:</p>$$\\begin{aligned}
(x^{2}+10x+25)+(y^{2}-2y+1) \\\\
&=-10+25+1 \\\\
&=16
\\end{aligned}\\,.$$<p>So $r^{2}=16$ and $r=4$. Area $=\\pi r^{2}=\\boldsymbol{16\\pi}$.</p>` }
  ]
} },
{ id: 'sat-right-triangles', track: 'sat', lab: 'intl-righttri', en: {
  title: 'Right triangles and trigonometry', level: 'Geometry and Trigonometry',
  observe: `<p>The hypotenuse is 1. Slide $\\theta$ and read $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$. Compare the values for $\\theta$ and for $90^\\circ-\\theta$, for example $30^\\circ$ and $60^\\circ$, or $20^\\circ$ and $70^\\circ$.</p>`,
  conjecture: `<ul><li>Which two values swap when you replace $\\theta$ by $90^\\circ-\\theta$?</li><li>What is $\\sin^{2}+\\cos^{2}$ for every angle?</li><li>How is $\\tan\\theta$ related to $\\sin\\theta$ and $\\cos\\theta$?</li></ul>`,
  formalise: `<div class="thm"><p>In a right triangle with acute angle $\\theta$: $\\sin\\theta=\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$, $\\cos\\theta=\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$, $\\tan\\theta=\\dfrac{\\text{opposite}}{\\text{adjacent}}=\\dfrac{\\sin\\theta}{\\cos\\theta}$. Then (1) $\\sin\\theta=\\cos(90^\\circ-\\theta)$; (2) $\\sin^{2}\\theta+\\cos^{2}\\theta=1$. Special triangles: $45^\\circ$-$45^\\circ$-$90^\\circ$ has sides 1 : 1 : $\\sqrt{2}$; $30^\\circ$-$60^\\circ$-$90^\\circ$ has sides 1 : $\\sqrt{3}$ : 2.</p></div>
<p><b>Proof.</b> (1) The other acute angle is $90^\\circ-\\theta$. The side opposite $\\theta$ is adjacent to $90^\\circ-\\theta$, so $\\sin\\theta=\\dfrac{\\text{opp}}{\\text{hyp}}=\\cos(90^\\circ-\\theta)$. (2) Let the legs be $a$ (opposite) and $b$ (adjacent), hypotenuse $c$: $\\sin^{2}\\theta+\\cos^{2}\\theta=\\dfrac{a^{2}+b^{2}}{c^{2}}=1$ by the Pythagorean theorem. The special triangles come from the diagonal of a unit square $(\\sqrt{2})$ and from half of an equilateral triangle of side 2 (height $\\sqrt{4-1}=\\sqrt{3}$). ∎</p>
<p><b>Similar triangles.</b> Triangles with equal angles have proportional sides, so the trigonometric ratios depend only on the angle, not the size. <b>Radians.</b> $180^\\circ=\\pi$ radians, so multiply degrees by $\\dfrac{\\pi}{180}$.</p>`,
  practice: [
  { q: `<p><b>1.</b> In right triangle $ABC$, the right angle is at $C$ and $\\sin A=\\dfrac{5}{13}$. What is $\\cos B$?</p>`,
    a: `<p>$A$ and $B$ are complementary, so</p>$$\\begin{aligned}
\\cos B &=\\cos(90^\\circ-A) \\\\
&=\\sin A \\\\
&=\\boldsymbol{\\dfrac{5}{13}}
\\,.
\\end{aligned}$$` },
  { q: `<p><b>2.</b> In a right triangle, $\\tan A=\\dfrac{3}{4}$ and the hypotenuse is 20. What is the length of the shorter leg?</p>`,
    a: `<p>The legs are in ratio 3 : 4, so the triangle is similar to 3-4-5 (hypotenuse 5). The scale factor is $\\dfrac{20}{5}=4$; the legs are 12 and 16. The shorter is <b>12</b>.</p>` },
  { q: `<p><b>3.</b> For the acute angles in a right triangle, $\\sin(3k)^\\circ=\\cos(2k+5)^\\circ$. What is $k$?</p>`,
    a: `<p>$\\sin x=\\cos(90^\\circ-x)$, so the angles $3k$ and $2k+5$ are complementary:</p>$$\\begin{aligned}
3k+2k+5=90 &\\Rightarrow 5k=85 \\\\
&\\Rightarrow\\boldsymbol{k=17}
\\,.
\\end{aligned}$$<p>Check: $\\sin 51^\\circ=\\cos 39^\\circ$ ✓.</p>` },
  { q: `<p><b>4.</b> The shortest side of a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle is 7. What is the length of the hypotenuse, and of the other leg?</p>`,
    a: `<p>Sides are in the ratio 1 : $\\sqrt{3}$ : 2. The shortest side (opposite $30^\\circ$) is 7, so the hypotenuse is <b>14</b> and the other leg is <b>$7\\sqrt{3}$</b> $\\approx 12.12$.</p>` },
  { q: `<p><b>5.</b> Triangle $DEF$ is similar to triangle $ABC$, with $D\\leftrightarrow A$, $E\\leftrightarrow B$, $F\\leftrightarrow C$. If $AB=6$, $DE=9$ and $BC=8$, what is $EF$?</p>`,
    a: `<p>The scale factor is $\\dfrac{DE}{AB}=\\dfrac{9}{6}=1.5$. $EF$ corresponds to $BC$: $1.5\\times 8=\\boldsymbol{12}$.</p>` }
  ]
} },
{ id: 'sat-probability', track: 'sat', lab: 'dice', en: {
  title: 'Probability with two dice', level: 'Problem-Solving and Data Analysis',
  observe: `<p>Roll two dice many times. The bars show how often each sum appears; the dots show the theoretical probability.</p>`,
  conjecture: `<ul><li>Which sum is most common? Why?</li><li>Do the bars match the dots better after 10 rolls or after 1,000?</li><li>Guess the probability of rolling a 7.</li></ul>`,
  formalise: `<div class="thm"><p>With fair dice there are 36 equally likely outcomes.</p>$$P(\\text{event})=\\dfrac{\\text{favourable outcomes}}{36}\\,.$$<p>For sum $s$ with $2\\le s\\le 12$, the number of favourable outcomes is $6-\\lvert s-7\\rvert $. The complement rule: $P(\\text{not }A)=1-P(A)$. Conditional probability: $P(A\\mid B)=\\dfrac{P(A\\text{ and }B)}{P(B)}$, which with equally likely outcomes is $\\dfrac{\\text{outcomes in both}}{\\text{outcomes in }B}$.</p></div>
<p><b>Proof of the count.</b> Fix the sum $s$. The first die shows $i$ and the second must show $s-i$, which has to be between 1 and 6. So $i$ runs from max$(1,s-6)$ to min$(6,s-1)$. For $s\\le 7$ that is $s-1=6-(7-s)$ values; for $s\\ge 7$ it is $13-s=6-(s-7)$ values. Both equal $6-\\lvert s-7\\rvert $. The count is greatest (6) at $s=7$, so $P(7)=\\dfrac{6}{36}=\\dfrac{1}{6}$. ∎</p>
<p><b>Test tips.</b> For “at least one”, use the complement. For two-way tables, restrict to the given row or column before dividing. Independent events: $P(A\\text{ and }B)=P(A)\\,P(B)$.</p>`,
  practice: [
  { q: `<p><b>1.</b> A fair die is rolled twice. What is the probability that the sum is at least 10?</p>`,
    a: `<p>Sum 10: 3 ways, 11: 2 ways, 12: 1 way. Total 6 of $36=\\boldsymbol{\\dfrac{1}{6}}$.</p>` },
  { q: `<p><b>2.</b> Two fair dice are rolled. What is the probability that at least one die shows a 6?</p>`,
    a: `<p>Complement: neither die is a 6, $5\\times 5=25$ outcomes. So P $=1-\\dfrac{25}{36}=\\boldsymbol{\\dfrac{11}{36}}$.</p>` },
  { q: `<p><b>3.</b> Two fair dice are rolled and the sum is 8. Given this, what is the probability that at least one die shows a 3?</p>`,
    a: `<p>Sum 8: (2,6), (3,5), (4,4), (5,3), (6,2): 5 outcomes. Those with a 3: (3,5) and (5,3): 2. Probability <b>$\\dfrac{2}{5}$</b>.</p>` },
  { q: `<p><b>4.</b> Of 80 students who play a sport, 30 are in Grade 11. Of 120 students who do not play a sport, 45 are in Grade 11. A Grade 11 student is chosen at random. What is the probability that the student plays a sport?</p>`,
    a: `<p>Grade 11 students: $30+45=75$. Of these, 30 play a sport: $\\dfrac{30}{75}=\\boldsymbol{\\dfrac{2}{5}}$.</p>` },
  { q: `<p><b>5.</b> In a game you roll one fair die. You win &#36;6 if it shows 6, win &#36;2 if it shows 5, and otherwise lose &#36;1. What is the expected gain per roll?</p>`,
    a: `$$\\begin{aligned}E&=\\dfrac{1}{6}(6)+\\dfrac{1}{6}(2)+\\dfrac{4}{6}(-1)\\\\&=\\dfrac{6+2-4}{6}=\\dfrac{4}{6}=\\dfrac{2}{3}\\end{aligned}$$<p>That is $\\dfrac{2}{3}\\approx 0.67$ dollars per roll.</p>` }
  ]
} },
{ id: 'sat-percent-rates', track: 'sat', lab: 'intl-percent', en: {
  title: 'Percent change and rates', level: 'Problem-Solving and Data Analysis',
  observe: `<p>The first bar is the start value. Set it to 200, change 1 to $+20\\%$ and change 2 to $-20\\%$. Read the three values and the overall change in the readout. Then try $+50\\%$ followed by $-50\\%$, and $+25\\%$ followed by $-20\\%$.</p>`,
  conjecture: `<ul><li>Does a 20 % increase followed by a 20 % decrease bring you back to the start? What single number do you multiply by for each change?</li><li>How do you find the overall multiplier for two successive changes?</li><li>After a $+25\\%$ change, what percent change brings you back? Is it $-25\\%$?</li></ul>`,
  formalise: `<div class="thm"><p><b>Theorem.</b> A change of $p$ % multiplies a quantity by $1+\\dfrac{p}{100}$ (a decrease has negative $p$). Successive changes of $p_{1}$ % and $p_{2}$ % multiply by $(1+\\frac{p_{1}}{100})(1+\\frac{p_{2}}{100})$, not by $1+\\dfrac{p_{1}+p_{2}}{100}$. To undo a change, divide by its multiplier: $\\text{old}=\\dfrac{\\text{new}}{1+\\frac{p}{100}}$. The percent change from $a$ to $b$ is $\\dfrac{b-a}{a}\\times 100$: always divide by the <em>starting</em> value.</p></div>
<p><b>Why.</b> $p$ % of $x$ is $(\\frac{p}{100})x$, so $x+(\\frac{p}{100})x=(1+\\frac{p}{100})x$. A second change multiplies this result again, so the two multipliers multiply. Example: $1.2\\times 0.8=0.96$, an overall <em>decrease</em> of 4 %. To undo $\\times 1.2$ you need $\\times(\\frac{1}{1.2})=\\times 0.8333\\ldots$, a decrease of 16.67 %, not 20 %, because the second percent is taken of the larger value. ∎</p>
<p><b>Rates and units.</b> A rate compares two quantities with different units (miles per gallon, dollars per hour). Convert units by multiplying by fractions equal to 1:</p>$$18\\ \\text{km/h}=18\\times\\dfrac{1000\\ \\text{m}}{1\\ \\text{km}}\\times\\dfrac{1\\ \\text{h}}{3600\\ \\text{s}}=5\\ \\text{m/s}\\,.$$<p>Keep the units in every step and check that they cancel. <b>Proportional relationships</b>: if a rate is constant, $\\text{quantity}=\\text{rate}\\times\\text{amount}$, so doubling the amount doubles the quantity.</p>`,
  practice: [
  { q: `<p><b>1.</b> A jacket costs &#36;80. Its price is reduced by 25 %, and a coupon then takes 10 % off the reduced price. (a) What is the final price, in dollars? (b) What single percent discount from &#36;80 is equivalent?</p>`,
    a: `<p>(a) In dollars:</p>$$\\begin{aligned}
80\\times 0.75\\times 0.90 &=80\\times 0.675 \\\\
&=\\boldsymbol{54}
\\,.
\\end{aligned}$$<p>(b) The overall multiplier is 0.675, so the overall discount is $1-0.675=0.325$, i.e. <b>32.5 %</b> (not 35 %).</p>` },
  { q: `<p><b>2.</b> The price of a shirt is increased by 25 %, and the new price is then decreased by 20 %. The final price is what percent of the original price?<br>A) 95 % &nbsp; B) 100 % &nbsp; C) 105 % &nbsp; D) 120 %</p>`,
    a: `<p>The overall multiplier is $1.25\\times 0.80=1.00$, so the final price is <b>100 %</b> of the original: <b>choice B</b>. (Choice C comes from adding the percents, $+25-20=+5$; the decrease is taken of the larger, already increased price, so the two changes cancel exactly.)</p>` },
  { q: `<p><b>3.</b> After a 20 % increase, a monthly plan costs &#36;36. What was the price before the increase, in dollars?</p>`,
    a: `<p>$36=1.20\\times\\text{old}$, so $\\text{old}=\\dfrac{36}{1.2}=\\boldsymbol{30}$. Check: $30\\times 1.2=36$ ✓. (Taking 20 % off &#36;36 would give &#36;28.80, which is wrong.)</p>` },
  { q: `<p><b>4.</b> The population of a town rose from 12,500 to 14,000. By approximately what percent did it increase?<br>A) 1.2 % &nbsp; B) 10.7 % &nbsp; C) 12 % &nbsp; D) 89.3 %</p>`,
    a: `<p>The increase is $14{,}000-12{,}500=1{,}500$. Percent change $=\\dfrac{1{,}500}{12{,}500}\\times 100=$ <b>12 %</b>: <b>choice C</b>. (B comes from dividing by the new value, $\\dfrac{1{,}500}{14{,}000}\\approx 10.7\\%$, which is a common mistake.)</p>` },
  { q: `<p><b>5.</b> (a) A car uses 6 gallons of fuel to travel 150 miles. At the same rate, how many gallons are needed to travel 400 miles? (b) A cyclist rides at 18 kilometres per hour. How many minutes does the cyclist need to ride 2 kilometres, to the nearest tenth of a minute?</p>`,
    a: `<p>(a) The rate is $\\dfrac{6}{150}=0.04$ gallons per mile, so 400 miles need $400\\times 0.04=$ <b>16 gallons</b>. (Equivalently, $\\dfrac{400}{150}=\\dfrac{8}{3}$ times as far, and $6\\times\\dfrac{8}{3}=16$.)</p><p>(b)</p>$$\\begin{aligned}\\text{Time}&=\\dfrac{\\text{distance}}{\\text{speed}}=\\dfrac{2}{18}\\ \\text{hours}=\\dfrac{1}{9}\\ \\text{hour}\\\\&=\\dfrac{60}{9}\\ \\text{minutes}\\approx\\boldsymbol{6.7}\\ \\text{minutes}\\end{aligned}$$<p>(In m/s the speed is 5, and $\\dfrac{2000}{5}=400$ s $=6.67$ min ✓.)</p>` }
  ]
} },
{ id: 'sat-inequalities', track: 'sat', lab: 'intl-abs', en: {
  title: 'Linear inequalities and absolute value', level: 'Algebra',
  observe: `<p>The blue curve is $y=\\lvert ax+b\\rvert $ and the orange line is $y=k$. The green part of the $x$-axis shows the values of $x$ that satisfy the inequality chosen in the menu. Set $a=1$, $b=0$ and $k=3$ with “&lt;”, then with “&gt;”.</p><p>Next set $a=2$, $b=-3$, $k=7$ with “$\\le$”. Finally set $k=0$, then $k=-1$, and watch the readout.</p>`,
  conjecture: `<ul><li>For $\\lvert x\\rvert <3$, what interval is marked? For $\\lvert x\\rvert >3$? Which one is a single piece and which is two pieces?</li><li>For $\\lvert ax+b\\rvert <k$, where is the centre of the solution interval, and how wide is it? How does $a$ change the width?</li><li>What happens when $k$ is negative? Explain why using the graph.</li></ul>`,
  formalise: `<div class="thm"><p><b>Theorem.</b> Let $k$ be a number. For $k>0$: $\\lvert u\\rvert <k\\Leftrightarrow-k<u<k$, and $\\lvert u\\rvert >k\\Leftrightarrow u<-k$ or $u>k$ (and the same with $\\le$, $\\ge$). For $k<0$: $\\lvert u\\rvert <k$ has no solution and $\\lvert u\\rvert >k$ is true for every $u$. In particular the solutions of $\\lvert x-c\\rvert <r$ $(r>0)$ are the numbers within distance $r$ of $c$: $c-r<x<c+r$.</p><p><b>Linear inequalities.</b> Adding or subtracting the same number keeps the inequality sign; multiplying or dividing by a <em>negative</em> number reverses it.</p></div>
<p><b>Proof.</b> $\\lvert u\\rvert $ is the distance from $u$ to 0 on the number line. The numbers at distance less than $k$ from 0 are exactly those between $-k$ and $k$; the numbers at distance more than $k$ lie beyond $-k$ or beyond $k$. A distance is never negative, so it is never less than a negative $k$ and always greater than it. For $u=x-c$ this is the distance from $x$ to $c$. For the sign rule: if $p<q$ then $q-p>0$, and multiplying by a negative $m$ gives $m(q-p)<0$, i.e. $mq<mp$. ∎</p>
<p><b>Test strategy.</b> Solve $\\lvert ax+b\\rvert <k$ by writing $-k<ax+b<k$ and solving all three parts at once. For a word problem such as “within 12 g of 500 g”, write $\\lvert m-500\\rvert \\le 12$. Check the answer by testing one value inside and one outside the solution set.</p>`,
  practice: [
  { q: `<p><b>1.</b> Which of the following is the solution set of $3-2x\\ge 11$?<br>A) $x\\ge-4$ &nbsp; B) $x\\le-4$ &nbsp; C) $x\\ge 4$ &nbsp; D) $x\\le 4$</p>`,
    a: `<p>Subtract 3: $-2x\\ge 8$. Divide by $-2$ and reverse the sign: $x\\le-4$. <b>Choice B.</b> Check: $x=-5$ gives $3+10=13\\ge 11$ ✓; $x=0$ gives 3, which fails. (A is the result of forgetting to reverse the sign.)</p>` },
  { q: `<p><b>2.</b> How many integers $x$ satisfy $\\lvert 2x-3\\rvert \\le 7$?</p>`,
    a: `$$\\begin{aligned}
-7\\le 2x-3\\le 7 &\\Rightarrow-4\\le 2x\\le 10 \\\\
&\\Rightarrow-2\\le x\\le 5
\\end{aligned}\\,.$$<p>The integers are $-2$, $-1$, 0, 1, 2, 3, 4, 5: <b>8</b> integers. (The figure with $a=2$, $b=-3$, $k=7$ and “$\\le$” shows the same interval.)</p>` },
  { q: `<p><b>3.</b> The solution set of $\\lvert x-c\\rvert \\le r$, where $c$ and $r$ are constants with $r>0$, is $-2\\le x\\le 10$. What are $c$ and $r$?</p>`,
    a: `<p>The solution set is the interval centred at $c$ with half-width $r$. The centre is the midpoint $\\dfrac{-2+10}{2}=\\boldsymbol{4}$, and the half-width is $\\dfrac{10-(-2)}{2}=\\boldsymbol{6}$. So $c=4$ and $r=6$. Check: $\\lvert x-4\\rvert \\le 6\\Leftrightarrow-2\\le x\\le 10$ ✓.</p>` },
  { q: `<p><b>4.</b> A machine fills bags with sugar so that the mass $m$ of each bag, in grams, is within 12 g of 500 g. Write an inequality with absolute value for $m$, and find the greatest and least acceptable masses.</p>`,
    a: `<p>“Within 12 g of 500 g” means the distance from $m$ to 500 is at most 12: <b>$\\lvert m-500\\rvert \\le 12$</b>. Then $-12\\le m-500\\le 12$, so $488\\le m\\le 512$. The least acceptable mass is <b>488 g</b> and the greatest is <b>512 g</b>.</p>` },
  { q: `<p><b>5.</b> (a) Lena has &#36;60. She must buy a &#36;12 backpack and then as many &#36;4 notebooks as she can. What is the greatest number of notebooks she can buy? (b) For which values of the constant $k$ does $\\lvert x-2\\rvert <k$ have no solution?</p>`,
    a: `<p>(a) The inequality is $12+4n\\le 60$, so $4n\\le 48$ and $n\\le 12$. The greatest number is <b>12</b> notebooks.</p><p>(b) An absolute value is never negative, so it can be less than $k$ only when $k>0$. There is no solution when <b>$k\\le 0$</b> (for $k=0$ we would need $\\lvert x-2\\rvert <0$, which is impossible; with “$\\le$” instead, $k=0$ would give the single solution $x=2$).</p>` }
  ]
} }
];
