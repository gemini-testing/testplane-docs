import type { ComponentProps } from "react";

// Storybook is deployed separately from the docs, including on nested CI paths.
export default function DocsLink({ to, ...props }: ComponentProps<"a"> & { to: string }) {
    return <a {...props} href={new URL(to, "https://testplane.io").href} />;
}
