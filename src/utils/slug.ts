/**
 * Converts a blog post title into a URL-safe slug without accents or special characters.
 */
export function slugifyTitle(title: string): string {
    return title
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}
