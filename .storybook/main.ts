import path from "path";
import { fileURLToPath } from "url";
import type { StorybookConfig } from "@storybook/react-webpack5";

const config: StorybookConfig = {
    stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
    staticDirs: [{ from: "../static/img/landing", to: "/img/landing" }],
    addons: [
        "@storybook/addon-webpack5-compiler-swc",
        "@storybook/addon-links",
        "@storybook/addon-essentials",
        "@chromatic-com/storybook",
        "@storybook/addon-interactions",
    ],
    framework: {
        name: "@storybook/react-webpack5",
        options: {},
    },
    docs: {
        autodocs: "tag",
    },
    swc: () => ({
        jsc: {
            transform: {
                react: {
                    runtime: "automatic",
                },
            },
        },
    }),
    webpackFinal: config => {
        if (config.module && config.module.rules) {
            const { rules } = config.module;

            const fileLoaderRule = rules.find(rule => rule?.test && rule.test.test(".svg")) as
                | { exclude: RegExp }
                | undefined;
            if (fileLoaderRule) {
                fileLoaderRule.exclude = /\.svg$/;
            }

            const cssLoaderIndex = rules.findIndex(rule => rule?.test && rule.test.test(".css"));
            rules.splice(cssLoaderIndex, 1);
        }

        const postCssLoader = {
            loader: "postcss-loader",
            options: {
                postcssOptions: {
                    ident: "postcss",
                    plugins: [require("@tailwindcss/postcss")],
                },
            },
        };

        const storybookDir = path.dirname(fileURLToPath(import.meta.url));
        const client = path.dirname(
            require.resolve("@docusaurus/core/lib/client/exports/Translate"),
        );

        return {
            ...config,
            resolve: {
                ...config.resolve,
                alias: {
                    ...config.resolve?.alias,
                    "@site": path.resolve(storybookDir, ".."),
                    "@docusaurus/Translate$": path.join(client, "Translate.js"),
                    "@docusaurus/Interpolate$": path.join(client, "Interpolate.js"),
                    "@generated/codeTranslations$": false, // Use the English source messages.
                    "@docusaurus/Link$": path.join(storybookDir, "DocsLink.tsx"),
                    "@docusaurus/useBaseUrl$": path.join(storybookDir, "useBaseUrl.ts"),
                    "@docusaurus/theme-common$": path.join(storybookDir, "theme.tsx"),
                },
            },
            module: {
                ...config.module,
                rules: [
                    ...(config.module?.rules as Record<string, any>[]),
                    {
                        test: /\.js$/,
                        include: client,
                        loader: "swc-loader",
                        options: { jsc: { parser: { syntax: "ecmascript", jsx: true } } },
                    },
                    {
                        test: /\.(sa|sc)ss$/,
                        use: ["style-loader", "css-loader", postCssLoader, "sass-loader"],
                    },
                    {
                        test: /\.css$/,
                        use: ["style-loader", "css-loader", postCssLoader],
                    },
                    {
                        test: /\.svg$/,
                        use: ["@svgr/webpack"],
                    },
                ],
            },
        };
    },
};
export default config;
