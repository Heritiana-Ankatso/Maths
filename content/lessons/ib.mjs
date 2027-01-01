/* Lessons of one track. Format: see content/AUTHORING.md */
export default [
{ id: 'ib-quadratics', track: 'ib', lab: 'parabola', en: {
  title: 'Quadratic functions: three forms, one graph', level: 'Functions',
  observe: '<p>Vary <i>a</i>, <i>b</i> and <i>c</i>. Watch the vertex (green) and the <i>x</i>-intercepts (orange). The discriminant is shown below the graph.</p>',
  conjecture: '<ul><li>What does the sign of <i>a</i> do to the graph?</li><li>How does the number of <i>x</i>-intercepts depend on the discriminant?</li><li>Where is the axis of symmetry compared with the two roots?</li></ul>',
  formalise: '<div class="thm"><p><b>Three forms.</b> Standard: <i>f</i>(x) = <i>ax</i>² + <i>bx</i> + <i>c</i>. Factorised: <i>a</i>(x − <i>p</i>)(x − <i>q</i>), roots <i>p</i>, <i>q</i>. Vertex: <i>a</i>(x − <i>h</i>)² + <i>k</i>, with the vertex at (<i>h</i>, <i>k</i>). The axis of symmetry is x = −<i>b</i>/(2<i>a</i>).</p></div><p><b>Show that</b> the axis of symmetry lies midway between the roots. <i>Answer.</i> The roots are (−<i>b</i> ± √Δ)/(2<i>a</i>); their mean is −<i>b</i>/(2<i>a</i>).</p><p><b>Command terms.</b> “Find” asks for an answer; “Show that” asks you to reach a given result with every step visible; “Hence” means use the previous result.</p>'
} },
{ id: 'ib-derivative', track: 'ib', lab: 'tangent', en: {
  title: 'The derivative as a limit', level: 'Calculus',
  observe: '<p>Choose a function and a point <i>x</i>₀. The orange line is a secant through two points at distance <i>h</i>. The dashed green line is the tangent. Make <i>h</i> smaller and smaller, from both sides.</p>',
  conjecture: '<ul><li>What happens to the secant slope as <i>h</i> → 0?</li><li>For <i>f</i>(x) = x², how does the tangent slope depend on <i>x</i>₀?</li><li>Guess the tangent slope for <i>x</i>³/4 at <i>x</i>₀ = 2, then check it.</li></ul>',
  formalise: '<div class="thm"><p><b>Definition.</b> <i>f′</i>(<i>a</i>) = lim<sub><i>h</i>→0</sub> (<i>f</i>(<i>a</i> + <i>h</i>) − <i>f</i>(<i>a</i>))/<i>h</i>. The gradient of the tangent at x = <i>a</i> is <i>f′</i>(<i>a</i>).</p></div><p><b>Show that</b> if <i>f</i>(x) = x³ then <i>f′</i>(x) = 3x². <i>Answer.</i> ((x + <i>h</i>)³ − x³)/<i>h</i> = (3x²<i>h</i> + 3x<i>h</i>² + <i>h</i>³)/<i>h</i> = 3x² + 3x<i>h</i> + <i>h</i>², which tends to 3x². This is the power rule d/dx xⁿ = nxⁿ⁻¹ for n = 3.</p>'
} }
];
