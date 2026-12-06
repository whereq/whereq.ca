/**
 * The search box theme used by the demo — the app's MetroUI values
 * expressed as the library's `--wq-search-*` tokens.
 */
export const DEMO_SEARCH_THEME = {
    fieldBg: "#1c2233",
    fieldBorder: "rgba(245,166,35,0.16)",
    fieldBorderFocus: "rgba(245,166,35,0.55)",
    text: "#f0e6c8",
    placeholder: "#6a737d",
    icon: "#8b949e",
    iconHover: "#f5a623",
    listBg: "#1c2233",
    listBorder: "rgba(245,166,35,0.16)",
    listText: "#f0e6c8",
    listDescription: "#8b949e",
    listActiveBg: "rgba(245,166,35,0.12)",
    listActiveText: "#fbd07f",
    radius: "2px",
    shadow: "0 18px 40px rgba(0,0,0,0.5)",
    font: "'Fira Code', monospace",
    fontSize: "13px",
};

/**
 * The copy field theme — the app's MetroUI values expressed as the
 * library's `--wq-copy-*` tokens. The button is the accent on a soft
 * accent ground rather than the library's cyan, so it sits in the palette.
 */
export const DEMO_COPY_THEME = {
    bg: "#161b27",
    border: "rgba(245,166,35,0.16)",
    text: "#f0e6c8",
    placeholder: "#6a737d",
    labelText: "#f5a623",
    labelBg: "#1c2233",
    buttonBg: "rgba(245,166,35,0.10)",
    buttonHoverBg: "rgba(245,166,35,0.22)",
    buttonText: "#f5a623",
    copiedBg: "rgba(63,214,143,0.16)",
    copiedText: "#3fd68f",
    radius: "2px",
    font: "'Fira Code', monospace",
    fontSize: "12.5px",
};

/**
 * The same theme for an install block: the label above the command is the
 * dim, letter-spaced caption the demo uses everywhere, not the accent.
 */
export const INSTALL_COPY_THEME = {
    ...DEMO_COPY_THEME,
    labelText: "#6a737d",
};
