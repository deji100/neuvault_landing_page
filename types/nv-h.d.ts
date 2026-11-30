import "react";

/**
 * <nv-h data-h="2"> is the heading stand-in used inside the home page's app mock-ups.
 * Those are pictures of the app, so their titles must not count as page headings, and a
 * plain div would be caught by the mock-ups' own `> div` style rules.
 */
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "nv-h": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}
