import { querySelector, querySelectorAll } from "./dom";
import { Media } from "../definitions";

// Full list here: https://ogp.me/
type OpenGraphTagName =
    | 'description'
    | 'og:title'
    | 'og:description'
    | 'og:image'
    | 'og:site_name'
    | 'og:url'
    | 'og:type'
    | 'article:tag'
    | 'article:author'
    | 'profile:username'
    | 'profile:first_name'

export function getOpenGraphTagValue(tagName: OpenGraphTagName): string | undefined {
    // Checking both 'content' which is according to the spec, and 'value' which is not
    // but is a common enough mistake to check for.
    const elt = querySelector(`meta[property='${tagName}']`);
    return elt?.getAttribute('content') ?? elt?.getAttribute('value');
}

export function getOpenGraphTagArrayValue(tagName: OpenGraphTagName): string[] {
    const elts = querySelectorAll(`meta[property='${tagName}']`);
    return elts.map(elt => elt.getAttribute('content') ?? elt.getAttribute('value'));
}

export function getCommonOpenGraphMediaValues(): Partial<Media> {
    // Extract some OpenGraph protocol tags where we can.
    // The docs don't specify exactly how the article and profile types work, 
    // but bluesky (perhaps incorrectly) uses 'profile:username' directly, for example.
    // In general, sites only provide the bare minimum to get the preview cards to show up 
    // in compatible clients, there's no guarantee any of these will be present.

    const author = getOpenGraphTagValue('profile:username')
        ?? getOpenGraphTagValue('article:author')
        ?? getOpenGraphTagValue('profile:first_name');
    const title = getOpenGraphTagValue('og:title') ?? document.title;
    const description = getOpenGraphTagValue('og:description') ?? getOpenGraphTagValue('description');
    const tags = getOpenGraphTagArrayValue('article:tag');

    return {
        author,
        title, 
        description, 
        tags
    }
}