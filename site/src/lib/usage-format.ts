export type Format = {
  id: string;
  title: string;
  /** Short install note: plain text, with code parts in their own objects */
  install: readonly (string | { readonly code: string })[];
  samples: readonly string[];
};
