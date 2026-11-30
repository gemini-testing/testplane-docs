export default function useBaseUrl(path: string) {
    return new URL(path.replace(/^\//, ""), document.baseURI).href;
}
