/* Lessons of one track. Format: see content/AUTHORING.md */
export default [
{ id: 'sat-quadratics', track: 'sat', lab: 'parabola', en: {
  title: 'Quadratics: solutions, vertex and the discriminant', level: 'Advanced Math',
  observe: `<p>Vary <i>a</i>, <i>b</i> and <i>c</i>. Count how many times the curve crosses the horizontal axis, and watch the discriminant. Try <i>a</i> = 1, <i>b</i> = −6 and change <i>c</i> from −6 to 6.</p>`,
  conjecture: `<ul><li>When does the curve never touch the <i>x</i>-axis?</li><li>When does it touch it at exactly one point?</li><li>If <i>a</i> &gt; 0, is the vertex the highest or the lowest point?</li></ul>`,
  formalise: `<div class="thm"><p>For <i>ax</i>² + <i>bx</i> + <i>c</i> = 0: if <i>b</i>² − 4<i>ac</i> &gt; 0 there are 2 real solutions, if = 0 there is 1, if &lt; 0 there are none. The vertex is at <i>x</i> = −<i>b</i>/(2<i>a</i>); it is the minimum if <i>a</i> &gt; 0 and the maximum if <i>a</i> &lt; 0. If the roots are <i>p</i> and <i>q</i>, the vertex is at <i>x</i> = (<i>p</i> + <i>q</i>)/2.</p></div>
<p><b>Why it works.</b> Complete the square: <i>ax</i>² + <i>bx</i> + <i>c</i> = <i>a</i>(<i>x</i> + <i>b</i>/(2<i>a</i>))² + (<i>c</i> − <i>b</i>²/(4<i>a</i>)). The squared part is never negative and is 0 only at <i>x</i> = −<i>b</i>/(2<i>a</i>), which is therefore the vertex. The equation equals 0 when (<i>x</i> + <i>b</i>/(2<i>a</i>))² = (<i>b</i>² − 4<i>ac</i>)/(4<i>a</i>²): a square equals a negative number for no real <i>x</i>, zero for one <i>x</i>, and a positive number for two.</p>
<p><b>Test strategy.</b> Factored form <i>a</i>(<i>x</i> − <i>p</i>)(<i>x</i> − <i>q</i>) shows the zeros; vertex form <i>a</i>(<i>x</i> − <i>h</i>)² + <i>k</i> shows the extreme value <i>k</i>. Pick the form that shows what the question asks for, and plug a value back in to check.</p>`,
  practice: [
  { q: `<p><b>1.</b> The equation <i>x</i>² − 8<i>x</i> + <i>c</i> = 0, where <i>c</i> is a constant, has exactly one solution. What is the value of <i>c</i>?</p>`,
    a: `<p>Exactly one solution means the discriminant is 0: (−8)² − 4(1)<i>c</i> = 64 − 4<i>c</i> = 0, so <b><i>c</i> = 16</b>. Check: <i>x</i>² − 8<i>x</i> + 16 = (<i>x</i> − 4)².</p>` },
  { q: `<p><b>2.</b> Which expression is equivalent to <i>x</i>² − 6<i>x</i> + 5, and shows the minimum value of the function?<br>A) (<i>x</i> − 3)² + 5 &nbsp; B) (<i>x</i> − 3)² − 4 &nbsp; C) (<i>x</i> + 3)² − 4 &nbsp; D) (<i>x</i> − 6)² + 5</p>`,
    a: `<p>Complete the square: <i>x</i>² − 6<i>x</i> + 5 = (<i>x</i> − 3)² − 9 + 5 = (<i>x</i> − 3)² − 4. <b>Choice B.</b> The minimum value is −4, at <i>x</i> = 3. (Check: expanding B gives <i>x</i>² − 6<i>x</i> + 9 − 4 ✓; A would give <i>x</i>² − 6<i>x</i> + 14.)</p>` },
  { q: `<p><b>3.</b> The function <i>f</i>(<i>x</i>) = −2(<i>x</i> − 1)(<i>x</i> + 3) has a maximum value. What is it?</p>`,
    a: `<p>The zeros are 1 and −3, so the vertex is at <i>x</i> = (1 + (−3))/2 = −1. <i>f</i>(−1) = −2(−2)(2) = <b>8</b>.</p>` },
  { q: `<p><b>4.</b> The system <i>y</i> = <i>x</i>² − 4<i>x</i> + 7 and <i>y</i> = 2<i>x</i> + <i>k</i> has no real solution. Which could be the value of <i>k</i>?<br>A) −5 &nbsp; B) −2 &nbsp; C) 0 &nbsp; D) 3</p>`,
    a: `<p>Set the expressions equal: <i>x</i>² − 6<i>x</i> + 7 − <i>k</i> = 0. No real solution means the discriminant is negative: 36 − 4(7 − <i>k</i>) = 8 + 4<i>k</i> &lt; 0, so <i>k</i> &lt; −2. Only <b>A) −5</b> works. (<i>k</i> = −2 gives discriminant 0, one solution, so B is wrong.)</p>` }
  ]
} },
{ id: 'sat-linear-systems', track: 'sat', lab: 'intl-linsys', en: {
  title: 'Systems of linear equations', level: 'Algebra',
  observe: `<p>Two lines, two equations. The green point is the solution of the system. Change the gradients and intercepts. Find settings with no solution, and settings with infinitely many.</p>`,
  conjecture: `<ul><li>What must be true about the gradients for the lines to cross exactly once?</li><li>What must be true about the gradients and intercepts when the lines never meet? When they are identical?</li><li>On the test, how could you recognise “no solution” or “infinitely many” just by comparing the equations?</li></ul>`,
  formalise: `<div class="thm"><p>For the system <i>y</i> = <i>m</i>₁<i>x</i> + <i>c</i>₁ and <i>y</i> = <i>m</i>₂<i>x</i> + <i>c</i>₂: if <i>m</i>₁ ≠ <i>m</i>₂ there is exactly one solution, <i>x</i> = (<i>c</i>₂ − <i>c</i>₁)/(<i>m</i>₁ − <i>m</i>₂). If <i>m</i>₁ = <i>m</i>₂ and <i>c</i>₁ ≠ <i>c</i>₂ there is no solution. If <i>m</i>₁ = <i>m</i>₂ and <i>c</i>₁ = <i>c</i>₂ there are infinitely many.</p></div>
<p><b>Proof.</b> A solution needs <i>m</i>₁<i>x</i> + <i>c</i>₁ = <i>m</i>₂<i>x</i> + <i>c</i>₂, i.e. (<i>m</i>₁ − <i>m</i>₂)<i>x</i> = <i>c</i>₂ − <i>c</i>₁. If <i>m</i>₁ ≠ <i>m</i>₂ we divide and get one <i>x</i> (then <i>y</i> follows). If <i>m</i>₁ = <i>m</i>₂ the left side is 0 for every <i>x</i>: the equation reads 0 = <i>c</i>₂ − <i>c</i>₁, which is false when <i>c</i>₁ ≠ <i>c</i>₂ (no <i>x</i> works) and true for all <i>x</i> when <i>c</i>₁ = <i>c</i>₂. ∎</p>
<p><b>Fast rule for <i>ax</i> + <i>by</i> = <i>e</i> forms.</b> If one equation is a multiple of the other (all three numbers scaled by the same factor) there are infinitely many solutions. If the left sides are multiples but the right sides are not, there is no solution.</p>
<p><b>Strategies.</b> Elimination (add or subtract to cancel a variable) and substitution are both fine; use the calculator’s graph intersection to check.</p>`,
  practice: [
  { q: `<p><b>1.</b> For the system <i>x</i> + <i>y</i> = 10 and 2<i>x</i> − <i>y</i> = 5, what is the value of <i>x</i>?</p>`,
    a: `<p>Add the equations: 3<i>x</i> = 15, so <b><i>x</i> = 5</b> (and <i>y</i> = 5).</p>` },
  { q: `<p><b>2.</b> The system 3<i>x</i> + <i>ky</i> = 7 and 6<i>x</i> + 8<i>y</i> = 14 has infinitely many solutions. What is <i>k</i>?</p>`,
    a: `<p>The second equation must be twice the first: 2(3<i>x</i> + <i>ky</i>) = 6<i>x</i> + 2<i>ky</i> = 6<i>x</i> + 8<i>y</i> ⇒ 2<i>k</i> = 8 ⇒ <b><i>k</i> = 4</b>. Right sides: 2 × 7 = 14 ✓.</p>` },
  { q: `<p><b>3.</b> The system <i>y</i> = −2<i>x</i> + 5 and 4<i>x</i> + 2<i>y</i> = <i>c</i> has infinitely many solutions. What is <i>c</i>?</p>`,
    a: `<p>Rewrite the second: 2<i>y</i> = −4<i>x</i> + <i>c</i>, so <i>y</i> = −2<i>x</i> + <i>c</i>/2. The gradients already match; the lines coincide when <i>c</i>/2 = 5, so <b><i>c</i> = 10</b>. (For any other <i>c</i> the lines are parallel: no solution.)</p>` },
  { q: `<p><b>4.</b> A gym charges a one-time joining fee plus a fixed monthly fee. After 3 months the total paid is $190, and after 7 months it is $330. What is the joining fee, in dollars?</p>`,
    a: `<p>Total = <i>f</i> + <i>m</i>·(months). Subtract: 4<i>m</i> = 330 − 190 = 140, so <i>m</i> = 35. Then <i>f</i> = 190 − 3(35) = 190 − 105 = <b>85</b>. Check: 85 + 7(35) = 330 ✓.</p>` },
  { q: `<p><b>5.</b> A shop sold 60 notebooks. Regular ones cost $3 each and premium ones $5 each, and total sales were $230. How many premium notebooks were sold?</p>`,
    a: `<p>Let <i>r</i> regular and <i>p</i> premium: <i>r</i> + <i>p</i> = 60, 3<i>r</i> + 5<i>p</i> = 230. Substituting <i>r</i> = 60 − <i>p</i>: 180 − 3<i>p</i> + 5<i>p</i> = 230 ⇒ 2<i>p</i> = 50 ⇒ <b><i>p</i> = 25</b>. Check: 35(3) + 25(5) = 105 + 125 = 230 ✓.</p>` }
  ]
} },
{ id: 'sat-exponential', track: 'sat', lab: 'intl-exp', en: {
  title: 'Exponential growth and decay', level: 'Advanced Math',
  observe: `<p>The curve is <i>y</i> = <i>a</i>·<i>b</i><sup><i>x</i></sup>. Set <i>a</i> = 1 and <i>b</i> = 1.5, then read the percent change for each step in the readout. Try <i>b</i> = 0.5 and <i>b</i> = 2. Use <i>a</i> to change the starting value.</p>`,
  conjecture: `<ul><li>How is the growth factor <i>b</i> related to a percent increase? To a percent decrease?</li><li>What does <i>a</i> represent in a real-world situation?</li><li>If <i>b</i> = 2, what happens after 3 steps? After 10?</li></ul>`,
  formalise: `<div class="thm"><p>A quantity that starts at <i>a</i> and changes by a fixed percent <i>r</i> (as a decimal) per period satisfies <i>f</i>(<i>t</i>) = <i>a</i>(1 + <i>r</i>)<sup><i>t</i></sup> (growth if <i>r</i> &gt; 0, decay if <i>r</i> &lt; 0), where <i>t</i> counts periods. If a quantity is multiplied by <i>b</i> every <i>p</i> periods, <i>f</i>(<i>t</i>) = <i>a</i><i>b</i><sup><i>t</i>/<i>p</i></sup>.</p></div>
<p><b>Why.</b> One period multiplies the amount by 1 + <i>r</i>: new = old + <i>r</i> × old = (1 + <i>r</i>) × old. After <i>t</i> periods you have multiplied <i>t</i> times: <i>a</i>(1 + <i>r</i>)(1 + <i>r</i>)…(1 + <i>r</i>) = <i>a</i>(1 + <i>r</i>)<sup><i>t</i></sup>. For “every <i>p</i> periods”, the number of completed blocks is <i>t</i>/<i>p</i>.</p>
<p><b>Reading the form.</b> In <i>a</i>·<i>b</i><sup><i>t</i>/<i>p</i></sup>, <i>a</i> is the initial amount, <i>b</i> the factor per block, and <i>p</i> the block length (for a half-life, <i>b</i> = ½ and <i>p</i> = the half-life). Rewriting: <i>a</i>·<i>b</i><sup><i>t</i></sup> = <i>a</i>·(<i>b</i><sup>2</sup>)<sup><i>t</i>/2</sup>.</p>`,
  practice: [
  { q: `<p><b>1.</b> A town has 50,000 people and its population grows 4% per year. Which function gives the population after <i>t</i> years, and what is the population after 3 years, to the nearest person?<br>A) 50,000(0.04)<sup><i>t</i></sup> &nbsp; B) 50,000 + 1.04<sup><i>t</i></sup> &nbsp; C) 50,000(1.04)<sup><i>t</i></sup> &nbsp; D) 50,000(1.4)<sup><i>t</i></sup></p>`,
    a: `<p>A 4% increase multiplies by 1.04 each year, so the function is <b>C) 50,000(1.04)<sup><i>t</i></sup></b>. After 3 years: 50,000 × 1.04³ = 50,000 × 1.124864 = 56,243.2 ≈ <b>56,243</b>.</p>` },
  { q: `<p><b>2.</b> A car bought for $24,000 loses 15% of its value each year. What is its value after 2 years, in dollars?</p>`,
    a: `<p>Each year multiplies by 0.85: 24,000 × 0.85² = 24,000 × 0.7225 = <b>17,340</b>. (Note: two losses of 15% do not make a 30% loss.)</p>` },
  { q: `<p><b>3.</b> A culture of bacteria is described by <i>P</i>(<i>t</i>) = 800 · 2<sup><i>t</i>/3</sup>, where <i>t</i> is in hours. (a) How long does it take for <i>P</i> to double? (b) By what factor does <i>P</i> increase every 9 hours?</p>`,
    a: `<p>(a) The exponent <i>t</i>/3 increases by 1 every 3 hours, and each +1 multiplies by 2: it doubles every <b>3 hours</b>.</p><p>(b) 9 hours is 3 blocks of 3 hours: 2³ = <b>8</b>. (Check: <i>P</i>(9)/<i>P</i>(0) = 2<sup>3</sup> = 8.)</p>` },
  { q: `<p><b>4.</b> Which function is equivalent to <i>f</i>(<i>t</i>) = 100(1.2)<sup><i>t</i></sup>, where <i>t</i> is in years, and shows the growth factor for each 2-year period?<br>A) 100(2.4)<sup><i>t</i>/2</sup> &nbsp; B) 100(1.44)<sup><i>t</i>/2</sup> &nbsp; C) 100(1.44)<sup>2<i>t</i></sup> &nbsp; D) 100(1.1)<sup><i>t</i>/2</sup></p>`,
    a: `<p>(1.2)<sup><i>t</i></sup> = ((1.2)²)<sup><i>t</i>/2</sup> = (1.44)<sup><i>t</i>/2</sup>. <b>Choice B.</b> It means that the quantity grows by 44% every 2 years.</p>` },
  { q: `<p><b>5.</b> A culture starts with 500 cells and doubles every 20 minutes. How many cells are there after 2 hours?</p>`,
    a: `<p>2 hours = 120 minutes = 6 blocks of 20 minutes, so 6 doublings: 500 × 2⁶ = 500 × 64 = <b>32,000</b>.</p>` }
  ]
} },
{ id: 'sat-scatter', track: 'sat', lab: 'intl-scatter', en: {
  title: 'Scatter plots and lines of best fit', level: 'Problem-Solving and Data Analysis',
  observe: `<p>Each point is one student: hours of revision (horizontal) and test score (vertical). Move the gradient and intercept sliders to make the line follow the points. The orange segments are the residuals. Watch the sum of squared residuals: make it as small as you can, then press “Best fit”.</p>`,
  conjecture: `<ul><li>What does the gradient mean for a student? What does the intercept mean?</li><li>Does the best line pass through every point? Through which special point does it pass (think about the average hours and the average score)?</li><li>Starting from the best-fit line, if you move it up by 1, does the sum of squared residuals go up or down? Why?</li></ul>`,
  formalise: `<div class="thm"><p>The least-squares line <i>y</i> = <i>mx</i> + <i>c</i> for data (<i>x</i><sub><i>i</i></sub>, <i>y</i><sub><i>i</i></sub>) has gradient <i>m</i> = Σ(<i>x</i><sub><i>i</i></sub> − <i>x̄</i>)(<i>y</i><sub><i>i</i></sub> − <i>ȳ</i>) / Σ(<i>x</i><sub><i>i</i></sub> − <i>x̄</i>)² and intercept <i>c</i> = <i>ȳ</i> − <i>m</i><i>x̄</i>. So the line passes through the point of averages (<i>x̄</i>, <i>ȳ</i>).</p></div>
<p><b>Proof.</b> Minimise <i>S</i> = Σ(<i>y</i><sub><i>i</i></sub> − <i>m</i><i>x</i><sub><i>i</i></sub> − <i>c</i>)². Write the residual as (<i>y</i><sub><i>i</i></sub> − <i>ȳ</i>) − <i>m</i>(<i>x</i><sub><i>i</i></sub> − <i>x̄</i>) − <i>d</i>, where <i>d</i> = <i>c</i> − (<i>ȳ</i> − <i>m</i><i>x̄</i>). Expanding, the cross terms with <i>d</i> vanish because Σ(<i>y</i><sub><i>i</i></sub> − <i>ȳ</i>) = 0 = Σ(<i>x</i><sub><i>i</i></sub> − <i>x̄</i>), leaving <i>S</i> = Σ((<i>y</i><sub><i>i</i></sub> − <i>ȳ</i>) − <i>m</i>(<i>x</i><sub><i>i</i></sub> − <i>x̄</i>))² + <i>n</i><i>d</i>². The last term is smallest (zero) when <i>d</i> = 0, i.e. <i>c</i> = <i>ȳ</i> − <i>m</i><i>x̄</i>. The first term is a quadratic in <i>m</i>, <i>S<sub>yy</sub></i> − 2<i>mS<sub>xy</sub></i> + <i>m</i>²<i>S<sub>xx</sub></i>, minimised at <i>m</i> = <i>S<sub>xy</sub></i>/<i>S<sub>xx</sub></i> (vertex of a parabola). ∎</p>
<p><b>Reading models.</b> The gradient is the predicted change in <i>y</i> per 1 unit of <i>x</i>; the intercept is the prediction at <i>x</i> = 0 (may be meaningless). A residual = actual − predicted. Predicting outside the range of the data (extrapolation) is unreliable. Correlation does not show cause.</p>`,
  practice: [
  { q: `<p><b>1.</b> A line of best fit for score <i>y</i> against hours <i>x</i> is <i>y</i> = 4.2<i>x</i> + 35. (a) Interpret the number 4.2. (b) What score does the model predict for 8 hours?</p>`,
    a: `<p>(a) For each additional hour of revision the model predicts the score to be <b>4.2 points higher</b>. (b) 4.2(8) + 35 = 33.6 + 35 = <b>68.6</b>.</p>` },
  { q: `<p><b>2.</b> For the model <i>y</i> = 4.2<i>x</i> + 35, a student who revised 7 hours scored 64. What is the residual for this student?</p>`,
    a: `<p>Predicted = 4.2(7) + 35 = 64.4. Residual = actual − predicted = 64 − 64.4 = <b>−0.4</b>. The negative sign means the student scored slightly below the prediction.</p>` },
  { q: `<p><b>3.</b> A line of best fit passes through (2, 50) and (6, 70). What score does it predict at <i>x</i> = 10?</p>`,
    a: `<p>Gradient = (70 − 50)/(6 − 2) = 5. Intercept: 50 = 5(2) + <i>c</i> ⇒ <i>c</i> = 40. So <i>y</i> = 5<i>x</i> + 40 and at <i>x</i> = 10: <b>90</b>. (Quicker: from <i>x</i> = 6 to 10 is 4 more, 4 × 5 = 20 more: 70 + 20 = 90.)</p>` },
  { q: `<p><b>4.</b> A least-squares line is <i>y</i> = 2<i>x</i> + 5 and the mean of the <i>x</i>-values is 10. What is the mean of the <i>y</i>-values?</p>`,
    a: `<p>The least-squares line passes through (<i>x̄</i>, <i>ȳ</i>), so <i>ȳ</i> = 2(10) + 5 = <b>25</b>.</p>` }
  ]
} },
{ id: 'sat-statistics', track: 'sat', lab: 'intl-dots', en: {
  title: 'Mean, median and spread', level: 'Problem-Solving and Data Analysis',
  observe: `<p>Ten data values are shown as dots on a number line. Drag a dot (or use the arrow keys). Watch the mean (green dashed line), the median (orange dotted line), the range and the standard deviation. Drag the largest value far to the right, then drag it back. Next, move the dots so that all values are close together.</p>`,
  conjecture: `<ul><li>Which of the mean and the median moves more when one value becomes very large?</li><li>What happens to the standard deviation when the values are clustered? When they are spread?</li><li>If you add 5 to every value, what happens to the mean and to the standard deviation? What if you double every value?</li></ul>`,
  formalise: `<div class="thm"><p>Let data have mean <i>x̄</i> and population standard deviation <i>s</i>. Then for the data <i>kx</i> + <i>b</i>: the mean is <i>kx̄</i> + <i>b</i>, the standard deviation is |<i>k</i>|<i>s</i>. The mean is the value <i>c</i> that minimises Σ(<i>x</i><sub><i>i</i></sub> − <i>c</i>)²; the median is not changed by a single extreme value but the mean is.</p></div>
<p><b>Proof.</b> Mean of <i>kx</i><sub><i>i</i></sub> + <i>b</i> is (Σ(<i>kx</i><sub><i>i</i></sub> + <i>b</i>))/<i>n</i> = <i>kx̄</i> + <i>b</i>. Each deviation becomes (<i>kx</i><sub><i>i</i></sub> + <i>b</i>) − (<i>kx̄</i> + <i>b</i>) = <i>k</i>(<i>x</i><sub><i>i</i></sub> − <i>x̄</i>), so the squared deviations are multiplied by <i>k</i>² and the standard deviation by |<i>k</i>|. For the minimising property: Σ(<i>x</i><sub><i>i</i></sub> − <i>c</i>)² = Σ(<i>x</i><sub><i>i</i></sub> − <i>x̄</i>)² + <i>n</i>(<i>x̄</i> − <i>c</i>)² (the cross term vanishes because Σ(<i>x</i><sub><i>i</i></sub> − <i>x̄</i>) = 0), which is smallest when <i>c</i> = <i>x̄</i>. ∎</p>
<p><b>On the test.</b> “Standard deviation” questions are about comparison: the set whose values are farther from the mean has the larger standard deviation. Sum problems: total = mean × count.</p>`,
  practice: [
  { q: `<p><b>1.</b> A data set is 3, 5, 5, 6, 7, 7, 8, 9, 10, 10. (a) Find the mean and the median. (b) One of the 10s is replaced by 40. Find the new mean and new median.</p>`,
    a: `<p>(a) Sum = 70, so the mean is 70/10 = <b>7</b>. The 5th and 6th values are 7 and 7: median <b>7</b>.</p><p>(b) The sum becomes 100, mean <b>10</b>. Sorted: 3, 5, 5, 6, 7, 7, 8, 9, 10, 40; the median is still <b>7</b>. The mean changed by 3, the median not at all.</p>` },
  { q: `<p><b>2.</b> Data set A is 10, 20, 30, 40, 50. Data set B is 28, 29, 30, 31, 32. Which statement is true?<br>A) A has the greater standard deviation. &nbsp; B) B has the greater standard deviation. &nbsp; C) They are equal because the means are equal. &nbsp; D) It cannot be determined.</p>`,
    a: `<p>Both have mean 30, but A’s values are farther from 30 (deviations ±10, ±20 versus ±1, ±2). <b>A</b> has the greater standard deviation. (Population SDs: A = √200 ≈ 14.1, B = √2 ≈ 1.4.)</p>` },
  { q: `<p><b>3.</b> The mean of 5 numbers is 12. A sixth number, 24, is added. What is the mean of the six numbers?</p>`,
    a: `<p>The total of the first five is 5 × 12 = 60. New total 84 over 6 numbers: 84/6 = <b>14</b>.</p>` },
  { q: `<p><b>4.</b> The mean of four numbers is 15. Three of them are 10, 12 and 20. What is the fourth?</p>`,
    a: `<p>Total = 4 × 15 = 60. The three known add to 42. The fourth is 60 − 42 = <b>18</b>.</p>` },
  { q: `<p><b>5.</b> A data set has mean 6 and standard deviation 2. Each value is multiplied by 3 and then 2 is added. What are the new mean and standard deviation?</p>`,
    a: `<p>Mean: 3(6) + 2 = <b>20</b>. Standard deviation: |3| × 2 = <b>6</b> (adding 2 shifts every value and does not change the spread).</p>` }
  ]
} },
{ id: 'sat-circles', track: 'sat', lab: 'intl-circle', en: {
  title: 'Circles in the coordinate plane', level: 'Geometry and Trigonometry',
  observe: `<p>Change the centre (<i>h</i>, <i>k</i>) and the radius <i>r</i>. The readout gives the equation of the circle. Then use the line sliders and see when the line touches the circle.</p>`,
  conjecture: `<ul><li>How do <i>h</i>, <i>k</i> and <i>r</i> appear in the equation? Watch the signs!</li><li>What is the radius if the equation says = 25?</li><li>For a tangent line, how is the distance from the centre related to <i>r</i>?</li></ul>`,
  formalise: `<div class="thm"><p>The circle with centre (<i>h</i>, <i>k</i>) and radius <i>r</i> is (<i>x</i> − <i>h</i>)² + (<i>y</i> − <i>k</i>)² = <i>r</i>². A point is inside the circle if (<i>x</i> − <i>h</i>)² + (<i>y</i> − <i>k</i>)² &lt; <i>r</i>², on it if equal, outside if greater.</p></div>
<p><b>Why.</b> By the Pythagorean (distance) formula, the distance from (<i>x</i>, <i>y</i>) to the centre is √((<i>x</i> − <i>h</i>)² + (<i>y</i> − <i>k</i>)²). The point is on the circle exactly when this equals <i>r</i>; squaring gives the equation. <b>Completing the square</b> turns <i>x</i>² + <i>y</i>² + <i>Dx</i> + <i>Ey</i> + <i>F</i> = 0 into this form: add (<i>D</i>/2)² and (<i>E</i>/2)² to both sides.</p>
<p><b>Tangent line.</b> A line is tangent when it meets the circle at exactly one point; the radius to that point is perpendicular to the line. Substituting the line into the circle’s equation gives a quadratic; the tangent case has discriminant 0.</p>`,
  practice: [
  { q: `<p><b>1.</b> The equation <i>x</i>² + <i>y</i>² − 4<i>x</i> + 6<i>y</i> − 12 = 0 defines a circle in the <i>xy</i>-plane. What are the centre and the radius?</p>`,
    a: `<p>Group and complete the squares: (<i>x</i>² − 4<i>x</i> + 4) + (<i>y</i>² + 6<i>y</i> + 9) = 12 + 4 + 9 = 25. So (<i>x</i> − 2)² + (<i>y</i> + 3)² = 25: centre <b>(2, −3)</b>, radius <b>5</b>.</p>` },
  { q: `<p><b>2.</b> A circle has centre (−2, 5) and passes through the point (1, 9). Which equation represents the circle?<br>A) (<i>x</i> + 2)² + (<i>y</i> − 5)² = 5 &nbsp; B) (<i>x</i> − 2)² + (<i>y</i> + 5)² = 25 &nbsp; C) (<i>x</i> + 2)² + (<i>y</i> − 5)² = 25 &nbsp; D) (<i>x</i> − 1)² + (<i>y</i> − 9)² = 25</p>`,
    a: `<p>The radius is the distance from the centre to (1, 9): √((1 + 2)² + (9 − 5)²) = √(9 + 16) = 5, so <i>r</i>² = 25. With centre (−2, 5): (<i>x</i> + 2)² + (<i>y</i> − 5)² = 25. <b>Choice C.</b></p>` },
  { q: `<p><b>3.</b> The line <i>y</i> = <i>x</i> + <i>k</i>, with <i>k</i> &gt; 0, is tangent to the circle <i>x</i>² + <i>y</i>² = 18. What is <i>k</i>?</p>`,
    a: `<p>Substitute: <i>x</i>² + (<i>x</i> + <i>k</i>)² = 18 ⇒ 2<i>x</i>² + 2<i>kx</i> + <i>k</i>² − 18 = 0. Tangent means discriminant 0: 4<i>k</i>² − 8(<i>k</i>² − 18) = 144 − 4<i>k</i>² = 0 ⇒ <i>k</i>² = 36 ⇒ <b><i>k</i> = 6</b>. (Check with distance: |<i>k</i>|/√2 = √18 = 3√2 ⇒ <i>k</i> = 6 ✓.)</p>` },
  { q: `<p><b>4.</b> Is the point (4, −1) inside, on, or outside the circle (<i>x</i> − 1)² + (<i>y</i> + 5)² = 30?</p>`,
    a: `<p>(4 − 1)² + (−1 + 5)² = 9 + 16 = 25, which is less than 30. So the point is <b>inside</b> the circle.</p>` },
  { q: `<p><b>5.</b> A circle has equation <i>x</i>² + <i>y</i>² + 10<i>x</i> − 2<i>y</i> + 10 = 0. What is its area, in terms of π?</p>`,
    a: `<p>Complete the squares: (<i>x</i>² + 10<i>x</i> + 25) + (<i>y</i>² − 2<i>y</i> + 1) = −10 + 25 + 1 = 16. So <i>r</i>² = 16 and <i>r</i> = 4. Area = π<i>r</i>² = <b>16π</b>.</p>` }
  ]
} },
{ id: 'sat-right-triangles', track: 'sat', lab: 'intl-righttri', en: {
  title: 'Right triangles and trigonometry', level: 'Geometry and Trigonometry',
  observe: `<p>The hypotenuse is 1. Slide θ and read sin θ, cos θ and tan θ. Compare the values for θ and for 90° − θ, for example 30° and 60°, or 20° and 70°.</p>`,
  conjecture: `<ul><li>Which two values swap when you replace θ by 90° − θ?</li><li>What is sin² + cos² for every angle?</li><li>How is tan θ related to sin θ and cos θ?</li></ul>`,
  formalise: `<div class="thm"><p>In a right triangle with acute angle θ: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent = sin θ/cos θ. Then (1) sin θ = cos(90° − θ); (2) sin²θ + cos²θ = 1. Special triangles: 45°-45°-90° has sides 1 : 1 : √2; 30°-60°-90° has sides 1 : √3 : 2.</p></div>
<p><b>Proof.</b> (1) The other acute angle is 90° − θ. The side opposite θ is adjacent to 90° − θ, so sin θ = opp/hyp = cos(90° − θ). (2) Let the legs be <i>a</i> (opposite) and <i>b</i> (adjacent), hypotenuse <i>c</i>: sin²θ + cos²θ = (<i>a</i>² + <i>b</i>²)/<i>c</i>² = 1 by the Pythagorean theorem. The special triangles come from the diagonal of a unit square (√2) and from half of an equilateral triangle of side 2 (height √(4 − 1) = √3). ∎</p>
<p><b>Similar triangles.</b> Triangles with equal angles have proportional sides, so the trigonometric ratios depend only on the angle, not the size. <b>Radians.</b> 180° = π radians, so multiply degrees by π/180.</p>`,
  practice: [
  { q: `<p><b>1.</b> In right triangle <i>ABC</i>, the right angle is at <i>C</i> and sin <i>A</i> = 5/13. What is cos <i>B</i>?</p>`,
    a: `<p><i>A</i> and <i>B</i> are complementary, so cos <i>B</i> = cos(90° − <i>A</i>) = sin <i>A</i> = <b>5/13</b>.</p>` },
  { q: `<p><b>2.</b> In a right triangle, tan <i>A</i> = 3/4 and the hypotenuse is 20. What is the length of the shorter leg?</p>`,
    a: `<p>The legs are in ratio 3 : 4, so the triangle is similar to 3-4-5 (hypotenuse 5). The scale factor is 20/5 = 4; the legs are 12 and 16. The shorter is <b>12</b>.</p>` },
  { q: `<p><b>3.</b> For the acute angles in a right triangle, sin(3<i>k</i>)° = cos(2<i>k</i> + 5)°. What is <i>k</i>?</p>`,
    a: `<p>sin <i>x</i> = cos(90° − <i>x</i>), so the angles 3<i>k</i> and 2<i>k</i> + 5 are complementary: 3<i>k</i> + 2<i>k</i> + 5 = 90 ⇒ 5<i>k</i> = 85 ⇒ <b><i>k</i> = 17</b>. Check: sin 51° = cos 39° ✓.</p>` },
  { q: `<p><b>4.</b> The shortest side of a 30°-60°-90° triangle is 7. What is the length of the hypotenuse, and of the other leg?</p>`,
    a: `<p>Sides are in the ratio 1 : √3 : 2. The shortest side (opposite 30°) is 7, so the hypotenuse is <b>14</b> and the other leg is <b>7√3</b> ≈ 12.12.</p>` },
  { q: `<p><b>5.</b> Triangle <i>DEF</i> is similar to triangle <i>ABC</i>, with <i>D</i> ↔ <i>A</i>, <i>E</i> ↔ <i>B</i>, <i>F</i> ↔ <i>C</i>. If <i>AB</i> = 6, <i>DE</i> = 9 and <i>BC</i> = 8, what is <i>EF</i>?</p>`,
    a: `<p>The scale factor is <i>DE</i>/<i>AB</i> = 9/6 = 1.5. <i>EF</i> corresponds to <i>BC</i>: 1.5 × 8 = <b>12</b>.</p>` }
  ]
} },
{ id: 'sat-probability', track: 'sat', lab: 'dice', en: {
  title: 'Probability with two dice', level: 'Problem-Solving and Data Analysis',
  observe: `<p>Roll two dice many times. The bars show how often each sum appears; the dots show the theoretical probability.</p>`,
  conjecture: `<ul><li>Which sum is most common? Why?</li><li>Do the bars match the dots better after 10 rolls or after 1,000?</li><li>Guess the probability of rolling a 7.</li></ul>`,
  formalise: `<div class="thm"><p>With fair dice there are 36 equally likely outcomes. P(event) = (favourable outcomes) / 36. For sum <i>s</i> the number of favourable outcomes is 6 − |<i>s</i> − 7|. The complement rule: P(not <i>A</i>) = 1 − P(<i>A</i>). Conditional probability: P(<i>A</i> | <i>B</i>) = P(<i>A</i> and <i>B</i>)/P(<i>B</i>), which with equally likely outcomes is (outcomes in both)/(outcomes in <i>B</i>).</p></div>
<p><b>Proof of the count.</b> Fix the sum <i>s</i>. The first die shows <i>i</i> and the second must show <i>s</i> − <i>i</i>, which has to be between 1 and 6. So <i>i</i> runs from max(1, <i>s</i> − 6) to min(6, <i>s</i> − 1). For <i>s</i> ≤ 7 that is <i>s</i> − 1 = 6 − (7 − <i>s</i>) values; for <i>s</i> ≥ 7 it is 13 − <i>s</i> = 6 − (<i>s</i> − 7) values. Both equal 6 − |<i>s</i> − 7|. The count is greatest (6) at <i>s</i> = 7, so P(7) = 6/36 = 1/6. ∎</p>
<p><b>Test tips.</b> For “at least one”, use the complement. For two-way tables, restrict to the given row or column before dividing. Independent events: P(<i>A</i> and <i>B</i>) = P(<i>A</i>)P(<i>B</i>).</p>`,
  practice: [
  { q: `<p><b>1.</b> A fair die is rolled twice. What is the probability that the sum is at least 10?</p>`,
    a: `<p>Sum 10: 3 ways, 11: 2 ways, 12: 1 way. Total 6 of 36 = <b>1/6</b>.</p>` },
  { q: `<p><b>2.</b> Two fair dice are rolled. What is the probability that at least one die shows a 6?</p>`,
    a: `<p>Complement: neither die is a 6, 5 × 5 = 25 outcomes. So P = 1 − 25/36 = <b>11/36</b>.</p>` },
  { q: `<p><b>3.</b> Two fair dice are rolled and the sum is 8. Given this, what is the probability that at least one die shows a 3?</p>`,
    a: `<p>Sum 8: (2,6), (3,5), (4,4), (5,3), (6,2): 5 outcomes. Those with a 3: (3,5) and (5,3): 2. Probability <b>2/5</b>.</p>` },
  { q: `<p><b>4.</b> Of 80 students who play a sport, 30 are in Grade 11. Of 120 students who do not play a sport, 45 are in Grade 11. A Grade 11 student is chosen at random. What is the probability that the student plays a sport?</p>`,
    a: `<p>Grade 11 students: 30 + 45 = 75. Of these, 30 play a sport: 30/75 = <b>2/5</b>.</p>` },
  { q: `<p><b>5.</b> In a game you roll one fair die. You win $6 if it shows 6, win $2 if it shows 5, and otherwise lose $1. What is the expected gain per roll?</p>`,
    a: `<p>E = (1/6)(6) + (1/6)(2) + (4/6)(−1) = (6 + 2 − 4)/6 = 4/6 = <b>$2/3</b> ≈ $0.67 per roll.</p>` }
  ]
} },
{ id: 'sat-percent-rates', track: 'sat', lab: 'intl-percent', en: {
  title: 'Percent change and rates', level: 'Problem-Solving and Data Analysis',
  observe: `<p>The first bar is the start value. Set it to 200, change 1 to +20 % and change 2 to −20 %. Read the three values and the overall change in the readout. Then try +50 % followed by −50 %, and +25 % followed by −20 %.</p>`,
  conjecture: `<ul><li>Does a 20 % increase followed by a 20 % decrease bring you back to the start? What single number do you multiply by for each change?</li><li>How do you find the overall multiplier for two successive changes?</li><li>After a +25 % change, what percent change brings you back? Is it −25 %?</li></ul>`,
  formalise: `<div class="thm"><p><b>Theorem.</b> A change of <i>p</i> % multiplies a quantity by 1 + <i>p</i>/100 (a decrease has negative <i>p</i>). Successive changes of <i>p</i>₁ % and <i>p</i>₂ % multiply by (1 + <i>p</i>₁/100)(1 + <i>p</i>₂/100), not by 1 + (<i>p</i>₁ + <i>p</i>₂)/100. To undo a change, divide by its multiplier: <i>old</i> = <i>new</i>/(1 + <i>p</i>/100). The percent change from <i>a</i> to <i>b</i> is (<i>b</i> − <i>a</i>)/<i>a</i> × 100: always divide by the <i>starting</i> value.</p></div>
<p><b>Why.</b> <i>p</i> % of <i>x</i> is (<i>p</i>/100)<i>x</i>, so <i>x</i> + (<i>p</i>/100)<i>x</i> = (1 + <i>p</i>/100)<i>x</i>. A second change multiplies this result again, so the two multipliers multiply. Example: 1.2 × 0.8 = 0.96, an overall <i>decrease</i> of 4 %. To undo ×1.2 you need ×(1/1.2) = ×0.8333…, a decrease of 16.67 %, not 20 %, because the second percent is taken of the larger value. ∎</p>
<p><b>Rates and units.</b> A rate compares two quantities with different units (miles per gallon, dollars per hour). Convert units by multiplying by fractions equal to 1: 18 km/h = 18 × (1000 m/1 km) × (1 h/3600 s) = 5 m/s. Keep the units in every step and check that they cancel. <b>Proportional relationships</b>: if a rate is constant, quantity = rate × amount, so doubling the amount doubles the quantity.</p>`,
  practice: [
  { q: `<p><b>1.</b> A jacket costs $80. Its price is reduced by 25 %, and a coupon then takes 10 % off the reduced price. (a) What is the final price, in dollars? (b) What single percent discount from $80 is equivalent?</p>`,
    a: `<p>(a) 80 × 0.75 × 0.90 = 80 × 0.675 = <b>$54</b>.</p><p>(b) The overall multiplier is 0.675, so the overall discount is 1 − 0.675 = 0.325, i.e. <b>32.5 %</b> (not 35 %).</p>` },
  { q: `<p><b>2.</b> The price of a shirt is increased by 25 %, and the new price is then decreased by 20 %. The final price is what percent of the original price?<br>A) 95 % &nbsp; B) 100 % &nbsp; C) 105 % &nbsp; D) 120 %</p>`,
    a: `<p>The overall multiplier is 1.25 × 0.80 = 1.00, so the final price is <b>100 %</b> of the original: <b>choice B</b>. (Choice C comes from adding the percents, +25 − 20 = +5; the decrease is taken of the larger, already increased price, so the two changes cancel exactly.)</p>` },
  { q: `<p><b>3.</b> After a 20 % increase, a monthly plan costs $36. What was the price before the increase, in dollars?</p>`,
    a: `<p>36 = 1.20 × <i>old</i>, so <i>old</i> = 36/1.2 = <b>30</b>. Check: 30 × 1.2 = 36 ✓. (Taking 20 % off $36 would give $28.80, which is wrong.)</p>` },
  { q: `<p><b>4.</b> The population of a town rose from 12,500 to 14,000. By approximately what percent did it increase?<br>A) 1.2 % &nbsp; B) 10.7 % &nbsp; C) 12 % &nbsp; D) 89.3 %</p>`,
    a: `<p>The increase is 14,000 − 12,500 = 1,500. Percent change = 1,500/12,500 × 100 = <b>12 %</b>: <b>choice C</b>. (B comes from dividing by the new value, 1,500/14,000 ≈ 10.7 %, which is a common mistake.)</p>` },
  { q: `<p><b>5.</b> (a) A car uses 6 gallons of fuel to travel 150 miles. At the same rate, how many gallons are needed to travel 400 miles? (b) A cyclist rides at 18 kilometres per hour. How many minutes does the cyclist need to ride 2 kilometres, to the nearest tenth of a minute?</p>`,
    a: `<p>(a) The rate is 6/150 = 0.04 gallons per mile, so 400 miles need 400 × 0.04 = <b>16 gallons</b>. (Equivalently, 400/150 = 8/3 times as far, and 6 × 8/3 = 16.)</p><p>(b) Time = distance/speed = 2/18 hours = 1/9 hour = 60/9 minutes = <b>6.7 minutes</b>. (In m/s the speed is 5, and 2000/5 = 400 s = 6.67 min ✓.)</p>` }
  ]
} },
{ id: 'sat-inequalities', track: 'sat', lab: 'intl-abs', en: {
  title: 'Linear inequalities and absolute value', level: 'Algebra',
  observe: `<p>The blue curve is <i>y</i> = |<i>ax</i> + <i>b</i>| and the orange line is <i>y</i> = <i>k</i>. The green part of the <i>x</i>-axis shows the values of <i>x</i> that satisfy the inequality chosen in the menu. Set <i>a</i> = 1, <i>b</i> = 0 and <i>k</i> = 3 with “&lt;”, then with “&gt;”.</p><p>Next set <i>a</i> = 2, <i>b</i> = −3, <i>k</i> = 7 with “≤”. Finally set <i>k</i> = 0, then <i>k</i> = −1, and watch the readout.</p>`,
  conjecture: `<ul><li>For |<i>x</i>| &lt; 3, what interval is marked? For |<i>x</i>| &gt; 3? Which one is a single piece and which is two pieces?</li><li>For |<i>ax</i> + <i>b</i>| &lt; <i>k</i>, where is the centre of the solution interval, and how wide is it? How does <i>a</i> change the width?</li><li>What happens when <i>k</i> is negative? Explain why using the graph.</li></ul>`,
  formalise: `<div class="thm"><p><b>Theorem.</b> Let <i>k</i> be a number. For <i>k</i> &gt; 0: |<i>u</i>| &lt; <i>k</i> ⇔ −<i>k</i> &lt; <i>u</i> &lt; <i>k</i>, and |<i>u</i>| &gt; <i>k</i> ⇔ <i>u</i> &lt; −<i>k</i> or <i>u</i> &gt; <i>k</i> (and the same with ≤, ≥). For <i>k</i> &lt; 0: |<i>u</i>| &lt; <i>k</i> has no solution and |<i>u</i>| &gt; <i>k</i> is true for every <i>u</i>. In particular the solutions of |<i>x</i> − <i>c</i>| &lt; <i>r</i> (<i>r</i> &gt; 0) are the numbers within distance <i>r</i> of <i>c</i>: <i>c</i> − <i>r</i> &lt; <i>x</i> &lt; <i>c</i> + <i>r</i>.</p><p><b>Linear inequalities.</b> Adding or subtracting the same number keeps the inequality sign; multiplying or dividing by a <i>negative</i> number reverses it.</p></div>
<p><b>Proof.</b> |<i>u</i>| is the distance from <i>u</i> to 0 on the number line. The numbers at distance less than <i>k</i> from 0 are exactly those between −<i>k</i> and <i>k</i>; the numbers at distance more than <i>k</i> lie beyond −<i>k</i> or beyond <i>k</i>. A distance is never negative, so it is never less than a negative <i>k</i> and always greater than it. For <i>u</i> = <i>x</i> − <i>c</i> this is the distance from <i>x</i> to <i>c</i>. For the sign rule: if <i>p</i> &lt; <i>q</i> then <i>q</i> − <i>p</i> &gt; 0, and multiplying by a negative <i>m</i> gives <i>m</i>(<i>q</i> − <i>p</i>) &lt; 0, i.e. <i>mq</i> &lt; <i>mp</i>. ∎</p>
<p><b>Test strategy.</b> Solve |<i>ax</i> + <i>b</i>| &lt; <i>k</i> by writing −<i>k</i> &lt; <i>ax</i> + <i>b</i> &lt; <i>k</i> and solving all three parts at once. For a word problem such as “within 12 g of 500 g”, write |<i>m</i> − 500| ≤ 12. Check the answer by testing one value inside and one outside the solution set.</p>`,
  practice: [
  { q: `<p><b>1.</b> Which of the following is the solution set of 3 − 2<i>x</i> ≥ 11?<br>A) <i>x</i> ≥ −4 &nbsp; B) <i>x</i> ≤ −4 &nbsp; C) <i>x</i> ≥ 4 &nbsp; D) <i>x</i> ≤ 4</p>`,
    a: `<p>Subtract 3: −2<i>x</i> ≥ 8. Divide by −2 and reverse the sign: <i>x</i> ≤ −4. <b>Choice B.</b> Check: <i>x</i> = −5 gives 3 + 10 = 13 ≥ 11 ✓; <i>x</i> = 0 gives 3, which fails. (A is the result of forgetting to reverse the sign.)</p>` },
  { q: `<p><b>2.</b> How many integers <i>x</i> satisfy |2<i>x</i> − 3| ≤ 7?</p>`,
    a: `<p>−7 ≤ 2<i>x</i> − 3 ≤ 7 ⇒ −4 ≤ 2<i>x</i> ≤ 10 ⇒ −2 ≤ <i>x</i> ≤ 5. The integers are −2, −1, 0, 1, 2, 3, 4, 5: <b>8</b> integers. (The figure with <i>a</i> = 2, <i>b</i> = −3, <i>k</i> = 7 and “≤” shows the same interval.)</p>` },
  { q: `<p><b>3.</b> The solution set of |<i>x</i> − <i>c</i>| ≤ <i>r</i>, where <i>c</i> and <i>r</i> are constants with <i>r</i> &gt; 0, is −2 ≤ <i>x</i> ≤ 10. What are <i>c</i> and <i>r</i>?</p>`,
    a: `<p>The solution set is the interval centred at <i>c</i> with half-width <i>r</i>. The centre is the midpoint (−2 + 10)/2 = <b>4</b>, and the half-width is (10 − (−2))/2 = <b>6</b>. So <i>c</i> = 4 and <i>r</i> = 6. Check: |<i>x</i> − 4| ≤ 6 ⇔ −2 ≤ <i>x</i> ≤ 10 ✓.</p>` },
  { q: `<p><b>4.</b> A machine fills bags with sugar so that the mass <i>m</i> of each bag, in grams, is within 12 g of 500 g. Write an inequality with absolute value for <i>m</i>, and find the greatest and least acceptable masses.</p>`,
    a: `<p>“Within 12 g of 500 g” means the distance from <i>m</i> to 500 is at most 12: <b>|<i>m</i> − 500| ≤ 12</b>. Then −12 ≤ <i>m</i> − 500 ≤ 12, so 488 ≤ <i>m</i> ≤ 512. The least acceptable mass is <b>488 g</b> and the greatest is <b>512 g</b>.</p>` },
  { q: `<p><b>5.</b> (a) Lena has $60. She must buy a $12 backpack and then as many $4 notebooks as she can. What is the greatest number of notebooks she can buy? (b) For which values of the constant <i>k</i> does |<i>x</i> − 2| &lt; <i>k</i> have no solution?</p>`,
    a: `<p>(a) The inequality is 12 + 4<i>n</i> ≤ 60, so 4<i>n</i> ≤ 48 and <i>n</i> ≤ 12. The greatest number is <b>12</b> notebooks.</p><p>(b) An absolute value is never negative, so it can be less than <i>k</i> only when <i>k</i> &gt; 0. There is no solution when <b><i>k</i> ≤ 0</b> (for <i>k</i> = 0 we would need |<i>x</i> − 2| &lt; 0, which is impossible; with “≤” instead, <i>k</i> = 0 would give the single solution <i>x</i> = 2).</p>` }
  ]
} }
];
