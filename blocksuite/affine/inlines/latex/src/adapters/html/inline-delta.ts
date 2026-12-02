import {
  InlineDeltaToHtmlAdapterExtension,
  type InlineHtmlAST,
} from '@blocksuite/affine-shared/adapters';

export const latexDeltaToHtmlAdapterMatcher = InlineDeltaToHtmlAdapterExtension(
  {
    name: 'inlineLatex',
    match: delta => !!delta.attributes?.latex,
    toAST: (delta, { current }) => {
      const latex = delta.attributes?.latex;
      if (!latex) {
        return current;
      }
      const hast: InlineHtmlAST = {
        type: 'text',
        value: `$${latex}$`,
      };
      return current.type === 'element'
        ? { ...current, children: [hast] }
        : hast;
    },
  }
);
