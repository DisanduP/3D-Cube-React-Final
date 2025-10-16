// Plain JS module that mounts the cube markup into a container element.
export default function mountCube(container) {
  const root = typeof container === 'string' ? document.querySelector(container) : container;
  if (!root) return;

  root.innerHTML = `
    <div class="grid">
      <label for="front" class="btn">Front</label>
      <label for="left" class="btn">Left</label>
      <label for="right" class="btn">Right</label>
      <label for="top" class="btn">Top</label>
      <label for="bottom" class="btn">Bottom</label>
      <label for="back" class="btn">Back</label>
    </div>

    <input type="radio" name="face" id="front" />
    <input type="radio" name="face" id="left" />
    <input type="radio" name="face" id="right" />
    <input type="radio" name="face" id="top" />
    <input type="radio" name="face" id="bottom" />
    <input type="radio" name="face" id="back" />

    <div class="container">
      <div class="cube">
        <div class="face front">Front</div>
        <div class="face back">Back</div>
        <div class="face top">Top</div>
        <div class="face right">Right</div>
        <div class="face left">Left</div>
        <div class="face bottom">Bottom</div>
      </div>
    </div>
  `;
}
