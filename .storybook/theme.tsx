import { createContext, useContext, useLayoutEffect, type ReactNode } from "react";
import styles from "../src/components/pages/LandingPage/landing.module.scss";

type Theme = "light" | "dark";
const ThemeContext = createContext<Theme>("light");

export function useColorMode() {
    return { colorMode: useContext(ThemeContext) };
}

export function LandingCanvas({ theme, children }: { theme: Theme; children: ReactNode }) {
    useLayoutEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    return (
        <ThemeContext.Provider value={theme}>
            <div className={styles.page} style={{ display: "flow-root", minHeight: "100vh" }}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
}
