import React, { useState } from "react";
import Translate, { translate } from "@docusaurus/Translate";
import Link from "@docusaurus/Link";
import { ArrowRight, Cloud, Display, Smartphone } from "@gravity-ui/icons";
import styles from "./landing.module.scss";

const environments = [
    {
        kind: "local",
        description: translate({
            id: "landing.network.localAlt",
            message: "Four browsers on a local machine",
        }),
        label: translate({ id: "landing.network.local", message: "Local machine" }),
        icon: Display,
        targets: ["Chrome", "Firefox", "Edge", "Safari"],
        connection: 'gridUrl: "local"',
    },
    {
        kind: "grid",
        description: translate({
            id: "landing.network.gridAlt",
            message:
                "Example remote grid with 12 sessions each for Chrome, Firefox, Edge, and Safari",
        }),
        label: translate({ id: "landing.network.grid", message: "Remote grid" }),
        icon: Cloud,
        targets: ["Chrome", "Firefox", "Edge", "Safari"],
        connection: "gridUrl: process.env.GRID_URL",
    },
    {
        kind: "devices",
        description: translate({
            id: "landing.network.devicesAlt",
            message: "Chrome on Android and Safari on iOS",
        }),
        label: translate({ id: "landing.network.device", message: "Real devices" }),
        icon: Smartphone,
        targets: ["Android · Chrome", "iOS · Safari"],
        connection: "gridUrl: process.env.APPIUM_URL",
    },
];

// These hand-placed Bézier curves run from the tilted orbit’s hub to each label center.
const orbitNodes = [
    { x: 130, y: 60, curve: "M262 116Q222 61" },
    { x: 454, y: 66, curve: "M314 118Q360 64" },
    { x: 107, y: 185, curve: "M259 151Q213 184" },
    { x: 472, y: 196, curve: "M315 151Q388 202" },
].map(({ x, y, curve }) => ({ x, y, route: `${curve} ${x} ${y}` }));

const poolColumns = [115, 465];
const poolRows = [62, 178];
const poolWidth = 154;
const hubRadius = 39;
const gridHub = {
    x: (poolColumns[0] + poolColumns[1]) / 2,
    y: (poolRows[0] + poolRows[1]) / 2,
};

// Each rounded connector turns halfway between the hub rim and the facing edge of its pool.
const gridNodes = poolRows.flatMap(y =>
    poolColumns.map(x => {
        const side = Math.sign(x - gridHub.x);
        const row = Math.sign(y - gridHub.y);
        const start = gridHub.x + side * hubRadius;
        const end = x - (side * poolWidth) / 2;
        const turn = (start + end) / 2;
        const radius = 8;
        const route = [
            `M${start} ${gridHub.y} H${turn - side * radius}`,
            `Q${turn} ${gridHub.y} ${turn} ${gridHub.y + row * radius} V${y - row * radius}`,
            `Q${turn} ${y} ${turn + side * radius} ${y} H${end}`,
        ].join(" ");
        return { x, y, route };
    }),
);
const poolSize = 12;

function BrowserLabel({ name, x, y = 0 }: { name: string; x: number; y?: number }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <circle r="2.7" fill="var(--accent)" />
            <text x="10" dominantBaseline="central" fontSize="12" fill="var(--ink)">
                {name}
            </text>
        </g>
    );
}

function GridPool({ name }: { name: string }) {
    return (
        <g transform={`translate(${-poolWidth / 2} -37)`}>
            <rect
                width={poolWidth}
                height="74"
                rx="8"
                fill="var(--card)"
                stroke="var(--line-strong)"
            />
            <BrowserLabel name={name} x={13} y={15} />
            <text
                x="142"
                y="15"
                dominantBaseline="central"
                textAnchor="end"
                fill="var(--muted)"
                fontSize="11"
            >
                ×{poolSize}
            </text>
            {Array.from({ length: poolSize }, (_, i) => (
                <g
                    key={i}
                    transform={`translate(${12 + (i % 6) * 23} ${31 + Math.floor(i / 6) * 17})`}
                >
                    <rect
                        width="17"
                        height="12"
                        rx="2"
                        fill="var(--selection)"
                        stroke="var(--route)"
                        strokeWidth=".9"
                    />
                    <path d="M1 4h15" fill="none" stroke="var(--route)" strokeWidth=".9" />
                </g>
            ))}
        </g>
    );
}

export function BrowserNetwork() {
    const [selected, setSelected] = useState(() =>
        environments.findIndex(env => env.kind === "grid"),
    );
    const { targets, connection, kind, description, icon: Icon } = environments[selected];
    const grid = kind === "grid";
    const hub = grid ? gridHub : { x: 287, y: 132 };
    return (
        <section className={styles.networkSection}>
            <div className={styles.networkWrap}>
                <div className={styles.networkCopy}>
                    <h2>
                        <Translate id="landing.network.title">One suite, any browser</Translate>
                    </h2>
                    <p>
                        <Translate id="landing.network.copy">
                            Test in any browser, including mobile browsers on Android emulators and
                            iOS devices. Run the same tests locally, in a container, or on a remote
                            grid.
                        </Translate>
                    </p>
                    <Link className={styles.guideLink} to="/docs/basic-guides/browsers-overview">
                        <Translate id="landing.network.guide">
                            Explore browser environments
                        </Translate>
                        <ArrowRight />
                    </Link>
                </div>
                <div className={styles.networkMap}>
                    <div
                        className={styles.networkChoices}
                        role="group"
                        aria-label={translate({
                            id: "landing.network.control",
                            message: "Execution environment",
                        })}
                    >
                        {environments.map(({ label, icon: Item }, i) => (
                            <button
                                type="button"
                                key={label}
                                aria-pressed={i === selected}
                                onClick={() => setSelected(i)}
                            >
                                <Item />
                                {label}
                            </button>
                        ))}
                    </div>
                    <svg
                        viewBox="0 0 580 236"
                        role="img"
                        aria-label={description}
                        className={styles.networkChart}
                    >
                        <defs>
                            <pattern
                                id="atlas-cross"
                                width="31"
                                height="31"
                                patternUnits="userSpaceOnUse"
                            >
                                <path
                                    d="M15 13v4m-2-2h4"
                                    stroke="var(--line-strong)"
                                    strokeWidth=".65"
                                />
                            </pattern>
                        </defs>
                        <rect width="580" height="236" fill="url(#atlas-cross)" opacity=".5" />
                        {!grid && (
                            <g
                                fill="none"
                                stroke="var(--line-strong)"
                                transform={`translate(${hub.x} ${hub.y}) rotate(-20)`}
                                strokeWidth=".8"
                            >
                                <circle r="83" strokeDasharray="2 6" />
                                <ellipse rx="192" ry="59" strokeDasharray="3 5" />
                                <ellipse rx="238" ry="76" opacity=".45" />
                            </g>
                        )}
                        <g key={selected} className={styles.routeGroup}>
                            {targets.map((name, i) => {
                                const node = kind === "devices" ? i * 3 : i;
                                const { x, y, route } = grid ? gridNodes[i] : orbitNodes[node];
                                const width = kind === "devices" ? 144 : 94;
                                return (
                                    <g key={name}>
                                        <path
                                            d={route}
                                            fill="none"
                                            stroke="var(--route)"
                                            strokeWidth="1.5"
                                        />
                                        <path
                                            d={route}
                                            className={styles.routeLight}
                                            pathLength="100"
                                            fill="none"
                                            stroke="var(--accent)"
                                            strokeWidth="2.6"
                                            strokeLinecap="round"
                                            strokeDasharray="4 100"
                                            style={{ animationDelay: -0.45 * i + "s" }}
                                        />
                                        <g transform={`translate(${x} ${y})`}>
                                            {grid ? (
                                                <GridPool name={name} />
                                            ) : (
                                                <>
                                                    <rect
                                                        x={-width / 2}
                                                        y="-15"
                                                        width={width}
                                                        height="30"
                                                        rx="15"
                                                        fill="var(--card)"
                                                        stroke="var(--line-strong)"
                                                    />
                                                    <BrowserLabel name={name} x={13 - width / 2} />
                                                </>
                                            )}
                                        </g>
                                    </g>
                                );
                            })}
                            <g transform={`translate(${hub.x} ${hub.y})`}>
                                <circle r={hubRadius} fill="var(--wash)" stroke="var(--route)" />
                                <circle r="31" fill="var(--ink)" />
                                <Icon
                                    x="-15"
                                    y="-15"
                                    width="30"
                                    height="30"
                                    color="var(--card)"
                                    className={styles.nodeIcon}
                                />
                            </g>
                        </g>
                    </svg>
                    <div className={styles.networkConfig}>
                        <span>testplane.config.ts</span>
                        <code key={connection}>{connection}</code>
                    </div>
                </div>
            </div>
        </section>
    );
}
