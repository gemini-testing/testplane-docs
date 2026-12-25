import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

interface ScreenshotProps {
    src: string;
    alt: string;
}

export function BlogScreenshot({ src, alt }: ScreenshotProps) {
    const url = useBaseUrl(`/img/blog/${src}`);

    return (
        <a className="block cursor-zoom-in" href={url} target="_blank" rel="noopener noreferrer">
            <img className="block h-auto max-w-full" src={url} alt={alt} loading="lazy" />
        </a>
    );
}

export function ScreenshotComparison({ src, alt }: ScreenshotProps) {
    const { i18n } = useDocusaurusContext();
    const labels =
        i18n.currentLocale === "ru"
            ? ["Эталон", "Новый скриншот", "Дифф looks-same"]
            : ["Expected", "Actual", "looks-same diff"];

    return (
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {["expected", "actual", "diff"].map((kind, index) => (
                <figure key={kind} className="m-0 min-w-0">
                    <figcaption className="mb-2 font-semibold">{labels[index]}</figcaption>
                    <BlogScreenshot src={`${src}-${kind}.png`} alt={`${alt} · ${labels[index]}`} />
                </figure>
            ))}
        </div>
    );
}
