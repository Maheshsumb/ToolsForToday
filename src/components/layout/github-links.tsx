export const GITHUB_REPOSITORY = "https://github.com/Maheshsumb/ToolsForToday";
export const GITHUB_CONTRIBUTING = `${GITHUB_REPOSITORY}/blob/main/CONTRIBUTING.md`;

export function GithubIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0">
    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.11.08 1.69 1.14 1.69 1.14.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.71-1.47-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.14-3-.11-.28-.49-1.42.11-2.96 0 0 .93-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.6 1.54.22 2.68.11 2.96.71.78 1.14 1.78 1.14 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
  </svg>;
}

export function GithubLink({ variant = "text" }: { variant?: "button" | "text" }) {
  return <a href={GITHUB_REPOSITORY} target="_blank" rel="noopener noreferrer"
    className={`inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring ${variant === "button" ? "border border-border bg-surface px-3 text-text hover:bg-surface-muted" : "text-muted hover:text-text hover:underline"}`}
    aria-label="ToolsForToday on GitHub (opens in a new tab)"><GithubIcon />GitHub</a>;
}

export function ContributionLink() {
  return <a href={GITHUB_CONTRIBUTING} target="_blank" rel="noopener noreferrer"
    className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-muted hover:text-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring">
    <GithubIcon />Contribute on GitHub<span className="sr-only"> (opens in a new tab)</span>
  </a>;
}
