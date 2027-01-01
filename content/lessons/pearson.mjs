/* Lessons of one track. Format: see content/AUTHORING.md */
export default [
{ id: 'pearson-angles', track: 'pearson', lab: 'angles', en: {
  title: 'Angle facts and why they hold', level: 'International GCSE · Geometry',
  observe: '<p>Drag the vertices of the triangle. Read each angle and the sum below the figure.</p>',
  conjecture: '<ul><li>What is the sum of the interior angles, whatever the triangle?</li><li>Extend one side of the triangle. What can you say about the exterior angle compared with the two interior angles it is not next to?</li><li>Write both ideas as sentences.</li></ul>',
  formalise: '<div class="thm"><p><b>Angle facts.</b> The interior angles of a triangle add up to 180°. An exterior angle equals the sum of the two opposite interior angles.</p></div><p><b>Proof of the second fact.</b> Let the interior angles be <i>a</i>, <i>b</i>, <i>c</i>, and extend the side beside <i>c</i>. The exterior angle <i>e</i> and <i>c</i> lie on a straight line, so <i>e</i> + <i>c</i> = 180°. Since <i>a</i> + <i>b</i> + <i>c</i> = 180°, we get <i>e</i> = <i>a</i> + <i>b</i>.</p><p><b>Exam habit.</b> When a question says “give reasons”, write each fact in words (“angles on a straight line add to 180°”) next to the step that uses it.</p>'
} }
];
