// Rehype plugin: wrap every markdown-rendered <table> in a scroll container.
//
// Why: the review pages now carry two kinds of table — a two-column
// specification sheet and a wider family comparison table with one column
// per sibling product. The prose column is 720px wide, so a four-column
// comparison table does not fit on a phone. Wrapping the table in a
// horizontally scrollable div lets the whole table keep its natural column
// widths and lets the reader swipe sideways, instead of squashing every
// column into an unreadable column of broken words.
//
// The wrapper is a plain div: no styling is applied here, only structure.
// The visual treatment lives in src/styles/global.css under `.table-wrap`.

// Depth-first walk over the hast tree. `fn` is called for every element
// child, together with the parent and the child's index in the parent's
// children array, so a visitor can replace a node in place.
function walk(node, fn) {
  if (!node || !Array.isArray(node.children)) return;
  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child && child.type === 'element') {
      fn(child, node, i);
      walk(child, fn);
    }
  }
}

export function rehypeTableWrap() {
  return (tree) => {
    walk(tree, (node, parent, index) => {
      if (node.tagName !== 'table') return;
      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-wrap'] },
        children: [node],
      };
    });
  };
}

export default rehypeTableWrap;
