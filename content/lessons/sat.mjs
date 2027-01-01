/* Lessons of one track. Format: see content/AUTHORING.md */
export default [
{ id: 'sat-quadratics', track: 'sat', lab: 'parabola', en: {
  title: 'Quadratics: solutions, vertex and the discriminant', level: 'Advanced Math',
  observe: '<p>Vary <i>a</i>, <i>b</i> and <i>c</i>. Count how many times the curve crosses the horizontal axis, and watch the discriminant.</p>',
  conjecture: '<ul><li>When does the curve never touch the <i>x</i>-axis?</li><li>When does it touch it at exactly one point?</li><li>If <i>a</i> &gt; 0, is the vertex the highest or the lowest point?</li></ul>',
  formalise: '<div class="thm"><p>For <i>ax</i>² + <i>bx</i> + <i>c</i> = 0: if <i>b</i>² − 4<i>ac</i> &gt; 0 there are 2 real solutions, if = 0 there is 1, if &lt; 0 there are none. The vertex is at x = −<i>b</i>/(2<i>a</i>); it is the minimum if <i>a</i> &gt; 0 and the maximum if <i>a</i> &lt; 0.</p></div><p><b>Practice.</b> For what value of <i>k</i> does x² + 6x + <i>k</i> = 0 have exactly one solution? <i>Solution.</i> The discriminant must be 0: 36 − 4<i>k</i> = 0, so <i>k</i> = 9. On the test, plug a value back in to check: x² + 6x + 9 = (x + 3)².</p>'
} },
{ id: 'sat-probability', track: 'sat', lab: 'dice', en: {
  title: 'Probability with two dice', level: 'Problem-Solving and Data Analysis',
  observe: '<p>Roll two dice many times. The bars show how often each sum appears; the dots show the theoretical probability.</p>',
  conjecture: '<ul><li>Which sum is most common? Why?</li><li>Do the bars match the dots better after 10 rolls or after 1,000?</li><li>Guess the probability of rolling a 7.</li></ul>',
  formalise: '<div class="thm"><p>With fair dice there are 36 equally likely outcomes. P(event) = (favourable outcomes) / 36. For sum <i>s</i> the number of favourable outcomes is 6 − |<i>s</i> − 7|.</p></div><p><b>Practice.</b> A fair die is rolled twice. What is the probability that the sum is at least 10? <i>Solution.</i> Sum 10: 3 ways, 11: 2 ways, 12: 1 way. Total 6 of 36 = 1/6.</p>'
} }
];
