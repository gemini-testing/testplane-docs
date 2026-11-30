import type { Meta, StoryObj } from "@storybook/react";
import { LandingCanvas } from "../../.storybook/theme";
import { AgentConsole } from "../components/pages/LandingPage/AgentConsole";
import { BrowserNetwork } from "../components/pages/LandingPage/BrowserNetwork";
import { FeatureLab } from "../components/pages/LandingPage/FeatureLab";
import { GlyphVignette } from "../components/pages/LandingPage/GlyphVignette";
import { OrbitField } from "../components/pages/LandingPage/OrbitField";
import { ReportPreview } from "../components/pages/LandingPage/ReportPreview";
import { Selectivity } from "../components/pages/LandingPage/Selectivity";
import styles from "../components/pages/LandingPage/landing.module.scss";

const meta = {
    title: "Landing page",
    decorators: [
        (Story, { globals }) => (
            <LandingCanvas theme={globals.theme === "dark" ? "dark" : "light"}>
                <Story />
            </LandingCanvas>
        ),
    ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const section: Story["decorators"] = [
    Story => (
        <div className={styles.blueprint}>
            <Story />
        </div>
    ),
];

export const OrbitalBackdrop: Story = {
    render: () => (
        <section className={styles.hero}>
            <div className={styles.space} style={{ position: "relative" }}>
                <GlyphVignette seed={7} />
                <OrbitField />
            </div>
        </section>
    ),
};

export const HtmlReporter: Story = {
    name: "HTML Reporter",
    render: () => (
        <div className={styles.showcase}>
            <ReportPreview />
        </div>
    ),
};

export const BrowserEnvironments: Story = { render: () => <BrowserNetwork />, decorators: section };
export const AffectedTests: Story = { render: () => <Selectivity />, decorators: section };
export const InsideATestRun: Story = { render: () => <FeatureLab />, decorators: section };
export const AgentCli: Story = {
    name: "Agent CLI",
    render: () => <AgentConsole />,
    decorators: section,
};
