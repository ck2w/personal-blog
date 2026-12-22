async function showArticleViews() {
    const publishedDate = document.querySelector(".article-header .article-time--published");
    const tracker = document.querySelector("script[data-goatcounter]");
    const path = window.goatcounter?.get_data?.()?.p;
    if (!publishedDate || !tracker || !path) return;

    const url = new URL(`/counter/${encodeURIComponent(path)}.json`, tracker.dataset.goatcounter);
    const response = await fetch(url);
    if (!response.ok && response.status !== 404) return;

    const count = response.status === 404 ? "0" : (await response.json()).count;
    if (typeof count !== "string" || !count) return;

    const views = document.createElement("span");
    views.lang = "zh-CN";
    views.textContent = `浏览 ${count} 次`;
    publishedDate.after(views);
}

showArticleViews().catch(() => {
    // Leave the article metadata usable if the counter is unavailable.
});
