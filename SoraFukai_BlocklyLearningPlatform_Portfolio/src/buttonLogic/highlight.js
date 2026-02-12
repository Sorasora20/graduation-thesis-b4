export function highlight(blockId, workspace) {
  const blocks = workspace.getAllBlocks();
  for (const block of blocks) {
    block.setHighlighted(false);
  }

  workspace.highlightBlock(blockId);
}
