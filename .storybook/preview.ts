import type { Preview } from "@storybook/react";

import "../src/scss/custom.scss";

const preview: Preview = {
    globalTypes: {
        theme: {
            defaultValue: "light",
            toolbar: { icon: "paintbrush", items: ["light", "dark"], dynamicTitle: true },
        },
    },
    parameters: {
        layout: "fullscreen",
        backgrounds: { disable: true },
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
};

export default preview;
