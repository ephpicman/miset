"use strict";

(() => {
    const STYLES = [
        { key: "regular", label: "Regular", className: "mi-regular" },
        { key: "outlined", label: "Outlined", className: "mi-outlined" },
        { key: "round", label: "Round", className: "mi-round" },
        { key: "sharp", label: "Sharp", className: "mi-sharp" },
        { key: "two-tone", label: "Two Tone", className: "mi-two-tone" }
    ];

    const PAGE_SIZE = 120;
    const elements = {
        grid: document.getElementById("iconGrid"),
        search: document.getElementById("iconSearch"),
        clear: document.getElementById("clearSearch"),
        count: document.getElementById("iconCount"),
        style: document.getElementById("styleFilter"),
        sort: document.getElementById("sortOrder"),
        loadMore: document.getElementById("loadMore"),
        details: document.getElementById("iconDetails"),
        animationToggle: document.getElementById("enableAnimations")
    };

    let icons = [];
    let filteredIcons = [];
    let visibleCount = 0;
    let selectedName = "";

    function createElement(tag, className, text) {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (typeof text === "string") {
            element.textContent = text;
        }

        return element;
    }

    function getStyle(key) {
        return STYLES.find((style) => style.key === key) || STYLES[0];
    }

    function createIcon(name, style) {
        const icon = createElement("span", "mi " + style.className, name);
        icon.setAttribute("aria-hidden", "true");
        return icon;
    }

    function createVariant(name, style, compact) {
        const variant = createElement("span", compact ? "icon-variant icon-variant-compact" : "icon-variant");
        variant.append(
            createIcon(name, style),
            createElement("span", "variant-label", style.label)
        );

        return variant;
    }

    function getMarkup(name, style) {
        return '<span class="mi ' + style.className + '" aria-hidden="true">' + name + "</span>";
    }

    async function copyText(value) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(value);
            return;
        }

        const field = createElement("textarea");
        field.value = value;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();

        const copied = document.execCommand("copy");
        field.remove();

        if (!copied) {
            throw new Error("Clipboard access is unavailable.");
        }
    }

    async function copyMarkup(name, style) {
        try {
            await copyText(getMarkup(name, style));
            elements.count.textContent = "Copied " + name + " (" + style.label + ").";
        } catch (error) {
            elements.count.textContent = "Unable to copy. Check clipboard permissions.";
        }
    }

    function createCopyButton(name, style, label) {
        const button = createElement("button", "icon-copy");
        button.type = "button";
        button.title = label;
        button.setAttribute("aria-label", label);
        button.appendChild(createIcon("content_copy", STYLES[0]));
        button.addEventListener("click", () => copyMarkup(name, style));
        return button;
    }

    function showDetails(name) {
        const icon = icons.find((item) => item.name === name);

        if (!icon) {
            return;
        }

        selectedName = name;
        elements.details.replaceChildren();
        elements.details.hidden = false;

        const heading = createElement("div", "details-heading");
        const titleGroup = createElement("div");
        titleGroup.append(
            createElement("h3", "", icon.name),
            createElement("p", "details-codepoint", "Unicode: U+" + icon.codepoint.toUpperCase())
        );

        const closeButton = createElement("button", "details-close", "Close");
        closeButton.type = "button";
        closeButton.addEventListener("click", () => {
            selectedName = "";
            elements.details.hidden = true;
            renderGrid();

            const trigger = Array.from(elements.grid.querySelectorAll(".icon-select"))
                .find((button) => button.dataset.iconName === name);

            if (trigger) {
                trigger.focus();
            }
        });

        heading.append(titleGroup, closeButton);

        const variants = createElement("div", "details-variants");

        STYLES.forEach((style) => {
            const card = createElement("div", "detail-variant");
            const code = createElement("code", "detail-class", "mi " + style.className);
            const copyButton = createElement("button", "detail-copy", "Copy HTML");
            copyButton.type = "button";
            copyButton.addEventListener("click", () => copyMarkup(name, style));

            const copyClassButton = createElement("button", "detail-copy", "Copy class");
            copyClassButton.type = "button";
            copyClassButton.addEventListener("click", async () => {
                try {
                    await copyText("mi " + style.className);
                    elements.count.textContent = "Copied CSS class for " + name + " (" + style.label + ").";
                } catch (error) {
                    elements.count.textContent = "Unable to copy. Check clipboard permissions.";
                }
            });

            card.append(
                createIcon(name, style),
                createElement("strong", "", style.label),
                code,
                copyButton,
                copyClassButton
            );
            variants.appendChild(card);
        });

        elements.details.append(heading, variants);
        renderGrid();
    }

    function createIconItem(icon) {
        const item = createElement("article", "icon-item" + (selectedName === icon.name ? " selected" : ""));
        const selectButton = createElement("button", "icon-select");
        selectButton.type = "button";
        selectButton.setAttribute("aria-pressed", String(selectedName === icon.name));
        selectButton.setAttribute("aria-label", "View " + icon.name + " in all styles");
        selectButton.dataset.iconName = icon.name;

        const selectedStyle = elements.style.value;
        const preview = createElement(
            "span",
            selectedStyle === "all" ? "icon-preview icon-preview-all" : "icon-preview"
        );

        if (selectedStyle === "all") {
            STYLES.forEach((style) => preview.appendChild(createVariant(icon.name, style, true)));
        } else {
            preview.appendChild(createIcon(icon.name, getStyle(selectedStyle)));
        }

        selectButton.append(
            preview,
            createElement("span", "name", icon.name)
        );

        selectButton.addEventListener("click", () => showDetails(icon.name));

        const copyStyle = selectedStyle === "all" ? STYLES[0] : getStyle(selectedStyle);
        const copyButton = createCopyButton(
            icon.name,
            copyStyle,
            "Copy " + icon.name + " HTML (" + copyStyle.label + ")"
        );

        item.append(selectButton, copyButton);
        return item;
    }

    function renderEmptyState(message) {
        const state = createElement("div", "empty-state");
        state.append(
            createIcon("search_off", STYLES[0]),
            createElement("p", "", message)
        );
        elements.grid.appendChild(state);
    }

    function renderGrid() {
        const fragment = document.createDocumentFragment();
        const visible = filteredIcons.slice(0, visibleCount);

        elements.grid.replaceChildren();

        if (visible.length === 0) {
            renderEmptyState("No matching icons found.");
        } else {
            visible.forEach((icon) => fragment.appendChild(createIconItem(icon)));
            elements.grid.appendChild(fragment);
        }

        elements.count.textContent =
            "Showing " + visible.length.toLocaleString() + " of " +
            filteredIcons.length.toLocaleString() + " icons (" +
            icons.length.toLocaleString() + " in the catalogue).";

        elements.loadMore.hidden = visibleCount >= filteredIcons.length;
        elements.loadMore.textContent =
            "Load more (" + Math.min(PAGE_SIZE, filteredIcons.length - visibleCount) + ")";
        elements.clear.hidden = elements.search.value.length === 0;
    }

    function applyFilters() {
        const query = elements.search.value.trim().toLowerCase().replace(/[\s-]+/g, "_");
        const direction = elements.sort.value === "desc" ? -1 : 1;

        filteredIcons = icons
            .filter((icon) => icon.name.includes(query))
            .sort((a, b) => direction * a.name.localeCompare(b.name));

        visibleCount = Math.min(PAGE_SIZE, filteredIcons.length);

        if (selectedName && !filteredIcons.some((icon) => icon.name === selectedName)) {
            selectedName = "";
            elements.details.hidden = true;
        }

        renderGrid();
    }

    async function initialise() {
        try {
            const response = await fetch("./data/icons.json");

            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }

            const catalogue = await response.json();

            icons = Object.entries(catalogue)
                .filter(([name, codepoint]) =>
                    /^[a-z0-9_]+$/.test(name) && /^[0-9a-f]{4,6}$/i.test(codepoint)
                )
                .map(([name, codepoint]) => ({ name, codepoint }));

            if (icons.length === 0) {
                throw new Error("The icon catalogue is empty.");
            }

            applyFilters();
        } catch (error) {
            elements.count.textContent = "The icon catalogue could not be loaded.";
            renderEmptyState("Unable to load data/icons.json. Open the demo through a local web server.");
            elements.loadMore.hidden = true;
        }
    }

    if (elements.animationToggle) {
        elements.animationToggle.addEventListener("change", () => {
            document.querySelectorAll("#animationDemo .mi-spin, #animationDemo .mi-pulse, #animationDemo .mi-bounce, #animationDemo .mi-fade, #animationDemo .mi-shake, #animationDemo .mi-beat")
                .forEach((icon) => {
                    icon.classList.toggle("mi-motion-opt-in", elements.animationToggle.checked);
                });
        });
    }

    elements.search.addEventListener("input", applyFilters);
    elements.style.addEventListener("change", applyFilters);
    elements.sort.addEventListener("change", applyFilters);

    elements.clear.addEventListener("click", () => {
        elements.search.value = "";
        elements.search.focus();
        applyFilters();
    });

    elements.loadMore.addEventListener("click", () => {
        visibleCount = Math.min(visibleCount + PAGE_SIZE, filteredIcons.length);
        renderGrid();
    });

    initialise();
})();
