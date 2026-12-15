const WORD_NS =
        "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
      const fields = [
        {
          name: "Promo hub H1",
          pattern: /^\s*\[?\s*(?:promo\s*hub\s*)?h1\s*:?\s*\]?/i,
        },
        {
          name: "Promo hub title",
          pattern: /^\s*\[?\s*promo\s+hub\s+title\s*\]?/i,
        },
        {
          name: "Promo landing page title",
          pattern: /^\s*\[?\s*promo\s+landing\s+page\s+title\s*\]?/i,
        },
        {
          name: "Preview title",
          pattern: /^\s*\[?\s*preview\s+title\b\s*\]?/i,
        },
        {
          name: "Full view title",
          pattern: /^\s*\[?\s*full\s*view\s+title\s*\]?/i,
        },
        { name: "Overlay title", pattern: /^\s*\[?\s*overlay\s+title\s*\]?/i },
      ];
      const sectionHeadingPatterns = [
        /^HERO ART\s*\/\s*PROMO HUB\s*\/\s*MARQUEE$/i,
        /^HERO IMAGE ART\s*\/\s*MARQUEE$/i,
        /^HERO\s*\/\s*CAROUSEL\s*:?$/i,
        /^STORY$/i,
        /^EMAIL\s+\d+x\d+(?:\s+\[[^\]]*\])?\s*:?$/i,
        /^APP PUSH\s*:?$/i,
        /^PROMO HUB KEY TERMS\s*:?$/i,
        /^PROMO LANDING PAGE(?:\s+\(MPP\))?(?:\s+\[HERO IMAGE ART\])?\s*:?$/i,
        /^PLAYER INBOX\s*:?$/i,
        /^OVERLAY(?:\s+\(POP-UP SCREEN\))?\s*:?$/i,
        /^TOASTER(?:\s+\[[^\]]*\])?\s*:?$/i,
        /^MARQUEE ART(?:\s+\[[^\]]*\])?\s*:?$/i,
        /^OVERVIEW TAB\s*:?$/i,
        /^HOW IT WORKS TAB\s*:?$/i,
      ];
      const scannedDocumentSectionOrder = [
        /^PROMO LANDING PAGE(?:\s+\(MPP\))?(?:\s+\[HERO IMAGE ART\])?\s*:?$/i,
        /^PLAYER INBOX\s*:?$/i,
        /^TOASTER(?:\s+\[[^\]]*\])?\s*:?$/i,
        /^OVERLAY(?:\s+\(POP-UP SCREEN\))?\s*:?$/i,
        /^PROMO HUB KEY TERMS\s*:?$/i,
        /^OVERVIEW TAB\s*:?$/i,
        /^HOW IT WORKS TAB\s*:?$/i,
      ];
      const assetGroups = [
        {
          name: "Provided PAT/EDS Image",
          assets: [
            { label: "Yes", name: "Promohub Reward Tiles-800x360" },
            { label: "No", name: "Promohub Tiles-800x360" },
          ],
        },
        {
          name: "Inbox",
          assets: [{ label: "Image", name: "Inbox_short_50x50" }],
        },
        {
          name: "Inbox Fullview",
          assets: [{ label: "Image", name: "Inbox-Detail-690x246" }],
        },
        {
          name: "Overlay",
          assets: [{ label: "Image", name: "Overlay EDS-840x246" }],
        },
        {
          name: "Toaster",
          assets: [{ label: "Image", name: "Toaster-65x65" }],
        },
      ];
      const coreComponents = [
        { id: "optimized-teaser", name: "Optimized Teaser" },
        { id: "mpp", name: "MPP" },
        { id: "rest-id", name: "REST ID" },
        { id: "pat-eds", name: "PAT and EDS" },
        { id: "static-tile", name: "Static Tile" },
        { id: "landing-page", name: "Landing Page" },
      ];
      // Static Tile and Landing Page stay available but are no longer ticked
      // automatically after a scan.
      const coreUncheckedByDefault = new Set(["static-tile", "landing-page"]);
      const isCoreChecked = (component) =>
        !coreUncheckedByDefault.has(component.id);

      const fileInput = document.getElementById("file-input");
      const dropArea = document.getElementById("drop-area");
      const pastedTextInput = document.getElementById("pasted-text");
      const statusBox = document.getElementById("status");
      const results = document.getElementById("results");
      const resultList = document.getElementById("result-list");
      const baseUrlInput = document.getElementById("base-url");
      const componentAssetPathInput = document.getElementById(
        "component-asset-path",
      );
      const assetList = document.getElementById("asset-list");
      const OPTIMIZED_TEASER_BASE_URL = "!!M2.Portal/myaccount/promotions/casino/";
      const urlTextInput = document.getElementById("url-text");
      const urlPreview = document.getElementById("url-preview");
      const urlPreviewValue = document.getElementById("url-preview-value");
      const buildOptions = document.getElementById("build-options");
      const coreOptions = document.getElementById("core-options");
      const buildResults = document.getElementById("build-results");
      const componentResults = document.getElementById("component-results");
      const componentCatalog = window.componentCatalog;
      let currentMatches = [];
      let currentParagraphs = [];

      document.querySelectorAll(".page-tab").forEach((tab) => {
        tab.addEventListener("click", () => setActivePage(tab.id));
      });
      baseUrlInput.addEventListener("input", renderAssetLinks);
      componentAssetPathInput.addEventListener("input", () => {
        baseUrlInput.value = componentAssetPathInput.value;
        renderAssetLinks();
        renderComponentAssetPaths();
      });
      baseUrlInput.addEventListener("input", () => {
        componentAssetPathInput.value = baseUrlInput.value;
        renderComponentAssetPaths();
      });
      urlPreview.appendChild(createCopyButton(() => urlPreviewValue.textContent));
      urlTextInput.addEventListener("input", updateUrlText);
      renderAssetLinks();
      renderCheckboxes(coreOptions, coreComponents, isCoreChecked, "core");
      coreOptions.addEventListener("change", () => {
        buildResults.hidden = true;
      });
      document
        .getElementById("build-button")
        .addEventListener("click", () => renderComponentRequirements());

      document
        .getElementById("choose-file")
        .addEventListener("click", () => fileInput.click());
      document
        .getElementById("file-mode-button")
        .addEventListener("click", () => setInputMode("file"));
      document
        .getElementById("text-mode-button")
        .addEventListener("click", () => setInputMode("text"));
      document
        .getElementById("scan-pasted-text")
        .addEventListener("click", scanPastedText);
      fileInput.addEventListener("change", () => {
        if (fileInput.files.length) scanFile(fileInput.files[0]);
        fileInput.value = "";
      });
      document.getElementById("reset-button").addEventListener("click", reset);

      function setActivePage(activeTabId) {
        const isAssetsPage = activeTabId === "assets-tab";
        document
          .getElementById("scan-tab")
          .setAttribute("aria-selected", String(!isAssetsPage));
        document
          .getElementById("assets-tab")
          .setAttribute("aria-selected", String(isAssetsPage));
        document.getElementById("scan-page").hidden = isAssetsPage;
        document.getElementById("assets-page").hidden = !isAssetsPage;
      }

      function setInputMode(mode) {
        const isTextMode = mode === "text";
        document.getElementById("file-mode-button").setAttribute(
          "aria-pressed",
          String(!isTextMode),
        );
        document.getElementById("text-mode-button").setAttribute(
          "aria-pressed",
          String(isTextMode),
        );
        document.getElementById("file-source-panel").hidden = isTextMode;
        document.getElementById("text-source-panel").hidden = !isTextMode;
      }

      function renderAssetLinks() {
        assetList.replaceChildren();
        const inputValue = baseUrlInput.value.trim();
        const basePath = inputValue.replace(/\\/g, "/").replace(/\/+$/, "");

        for (const group of assetGroups) {
          const section = document.createElement("section");
          section.className = "asset-group";
          const heading = document.createElement("h2");
          heading.textContent = group.name;
          const items = document.createElement("div");
          items.className = "asset-items";

          for (const asset of group.assets) {
            const item = document.createElement("div");
            item.className = "asset-item";
            const label = document.createElement("span");
            label.className = "asset-label";
            label.textContent = asset.label;
            const path = document.createElement("code");
            path.className = `asset-path${basePath ? "" : " empty"}`;
            path.textContent = basePath
              ? joinAssetPath(basePath, asset.name)
              : "Enter a base file path above";
            const name = document.createElement("span");
            name.className = "asset-name";
            name.textContent = asset.name;
            item.append(label, path, name);
            items.appendChild(item);
          }

          section.append(heading, items);
          assetList.appendChild(section);
        }
      }

      function renderCheckboxes(container, components, checked, group) {
        container.replaceChildren();
        for (const component of components) {
          const label = document.createElement("label");
          label.className = "component-option";
          const checkbox = document.createElement("input");
          checkbox.type = "checkbox";
          checkbox.value = component.id;
          checkbox.dataset.componentGroup = group;
          checkbox.checked =
            typeof checked === "function" ? checked(component) : checked;
          const name = document.createElement("span");
          name.textContent = component.name;
          label.append(checkbox, name);
          container.appendChild(label);
        }
      }

      function readComponentSource(field) {
        const sources = field.sources || [
          { aliases: field.aliases || [], section: field.section },
        ];
        for (const source of sources) {
          let paragraphs = currentParagraphs;
          if (source.section) {
            const sectionPattern = new RegExp(`^${source.section}\\s*:?$`, "i");
            const start = paragraphs.findIndex((paragraph) =>
              sectionPattern.test(paragraph.text.trim()),
            );
            if (start < 0) continue;
            let end = paragraphs.length;
            for (let index = start + 1; index < paragraphs.length; index += 1) {
              if (
                sectionHeadingPatterns.some((pattern) =>
                  pattern.test(paragraphs[index].text.trim()),
                )
              ) {
                end = index;
                break;
              }
            }
            paragraphs = paragraphs.slice(start + 1, end);
          }

          if (source.wholeSection) {
            // Take the whole body of the section, one line per row.
            const body = paragraphs
              .map((paragraph) => paragraph.text.trim())
              .filter(Boolean);
            if (body.length) return body.join("\n");
            continue;
          }

          for (const alias of source.aliases || []) {
            const escaped = alias
              .split(/\s+/)
              .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
              .join("\\s+");
            const labelPattern = new RegExp(
              `^\\s*\\[?\\s*${escaped}\\s*\\]?(?:\\s*\\[[^\\]]*\\])?\\s*(?::\\s*(.*))?$`,
              "i",
            );

            for (let index = 0; index < paragraphs.length; index += 1) {
              const match = paragraphs[index].text.trim().match(labelPattern);
              if (!match) continue;
              // A bracketed note after the colon, such as "[last step for
              // prizing]", is a writer's instruction, not copy, so it is dropped.
              // Any real text after the colon is kept as content.
              const inlineValue = (match[1] || "")
                .replace(/^\s*\[[^\]]*\]\s*/, "")
                .trim();
              if (inlineValue && !source.collectValues) return inlineValue;

              const collected = [];
              for (
                let valueIndex = index + 1;
                valueIndex < paragraphs.length;
                valueIndex += 1
              ) {
                const nextValue = paragraphs[valueIndex].text.trim();
                if (!nextValue) continue;
                if (
                  /^\[[^\]]+\]$/.test(nextValue) ||
                  /^H[1-6]\s*:?\s*$/i.test(nextValue) ||
                  (source.stopBefore || []).some((pattern) =>
                    new RegExp(pattern, "i").test(nextValue),
                  ) ||
                  sectionHeadingPatterns.some((pattern) =>
                    pattern.test(nextValue),
                  )
                )
                  break;
                if (!source.collectValues) return nextValue;
                collected.push(nextValue);
              }
              if (inlineValue) {
                // Final prize step written after the colon: add it to the end of
                // the list unless the steps below already contain it.
                const normalize = (value) =>
                  value
                    .replace(/^\s*(?:\d{1,2}[.)]|[\u2022*-])\s*/, "")
                    .replace(/\s+/g, " ")
                    .trim()
                    .toLowerCase();
                if (
                  !collected.some(
                    (item) => normalize(item) === normalize(inlineValue),
                  )
                )
                  collected.push(inlineValue);
              }
              if (collected.length) return collected.join("\n");
            }
          }
        }
        return "";
      }

      function renderComponentRequirements() {
        const selectedIds = Array.from(
          document.querySelectorAll(
            '#core-options input:checked',
          ),
          (checkbox) => checkbox.value,
        );
        if (!selectedIds.length) {
          showStatus("Select at least one component to see its required fields.");
          return;
        }

        componentResults.replaceChildren();
        for (const id of selectedIds) {
          const component = componentCatalog?.[id];
          if (!component) {
            showStatus(`Requirements for "${id}" are not available.`);
            componentResults.replaceChildren();
            buildResults.hidden = true;
            return;
          }

          const card = document.createElement("section");
          card.className = "component-card";
          const heading = document.createElement("h3");
          heading.textContent = component.name;
          const fieldList = document.createElement("div");
          fieldList.className = "component-fields";

          for (const field of component.fields) {
            const wrapper = document.createElement("div");
            wrapper.className = "component-field";
            const label = document.createElement("span");
            label.className = "component-field-name";
            label.textContent = field.name;
            const value = document.createElement("span");
            value.className = "component-field-value";
            const sourceValue = readComponentSource(field);
            wrapper.append(label, value);
            if (field.assetName) {
              value.dataset.assetName = field.assetName;
              value.textContent = getComponentAssetPath(field.assetName);
            } else if (field.urlBase) {
              // Link built from the "URL Text" input; falls back to the old value.
              value.dataset.urlBase = field.urlBase;
              value.dataset.defaultText =
                sourceValue || field.fallback || MISSING_VALUE_MESSAGE;
              value.dataset.defaultKind = sourceValue
                ? ""
                : field.fallback
                  ? "fallback"
                  : "missing";
              applyUrlField(value, wrapper);
            } else if (sourceValue) {
              const shown = formatComponentValue(field, sourceValue);
              if (field.maxChars) {
                // Editable so the user can fix an over-limit value; never truncated.
                const input = document.createElement("input");
                input.type = "text";
                input.className = "url-input field-edit";
                input.value = shown;
                input.spellcheck = false;
                input.setAttribute("aria-label", `${field.name} text`);
                value.replaceWith(input);
                const update = attachValueTools(wrapper, field, () => input.value);
                input.addEventListener("input", update);
              } else {
                value.textContent = shown;
                attachValueTools(wrapper, field, () => shown);
              }
            } else if (field.fallback) {
              value.classList.add("fallback");
              value.textContent = field.fallback;
            } else {
              value.classList.add("missing");
              value.textContent = MISSING_VALUE_MESSAGE;
            }
            if (field.assetName && field.fallback) {
              const note = document.createElement("span");
              note.className = "asset-name fallback";
              note.textContent = field.fallback;
              wrapper.appendChild(note);
            }
            if (field.blankImage) {
              const download = document.createElement("button");
              download.className = "button button-secondary blank-image-download";
              download.type = "button";
              download.textContent = `Download blank ${field.blankImage.width} × ${field.blankImage.height} PNG`;
              download.addEventListener("click", () =>
                downloadBlankImage(field.blankImage),
              );
              wrapper.appendChild(download);
            }
            addFieldCopyButton(wrapper, field);
            fieldList.appendChild(wrapper);
          }

          card.append(heading, fieldList);
          componentResults.appendChild(card);
        }

        buildResults.hidden = false;
        buildResults.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      // Adds a Copy button to a required-field row so the value can be copied
      // without highlighting it. Missing-value notices and URL fields (which
      // add their own button once a link is generated) are skipped.
      function addFieldCopyButton(wrapper, field) {
        if (field.urlBase) return;
        const valueElement = wrapper.querySelector(".component-field-value");
        const input = wrapper.querySelector(".field-edit");
        if (!input && valueElement?.classList.contains("missing")) return;
        const button = createCopyButton(() =>
          input ? input.value : valueElement.textContent,
        );
        button.classList.add("field-copy");
        const anchor = wrapper.querySelector(".field-correction");
        wrapper.insertBefore(button, anchor || null);
      }

      const htmlEntityMap = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\u2122": "&trade;",
        "\u00AE": "&reg;",
        "\u00A9": "&copy;",
        "\u2018": "&lsquo;",
        "\u2019": "&rsquo;",
        "\u201C": "&ldquo;",
        "\u201D": "&rdquo;",
        "\u2013": "&ndash;",
        "\u2014": "&mdash;",
        "\u2026": "&hellip;",
        "\u00A0": "&nbsp;",
      };

      // Escapes special characters to HTML entities. Existing entities such as
      // &trade; or &amp; are left alone so nothing is double-encoded.
      function encodeHtmlEntities(text) {
        return text.replace(
          /&(?:[a-z][a-z0-9]*|#\d+|#x[0-9a-f]+);|[&<>\u2122\u00AE\u00A9\u2018\u2019\u201C\u201D\u2013\u2014\u2026\u00A0]/gi,
          (match) => (match.length > 1 ? match : htmlEntityMap[match] || match),
        );
      }

      function formatPromotionalDate(text) {
        return text
          .replace(/&ndash;|&mdash;/gi, "\u2013")
          .replace(/\s+/g, " ")
          .replace(/\s*[\u2010-\u2015-]\s*/g, " \u2013 ")
          .trim();
      }

      function buildUnorderedList(text) {
        let items;
        if (/<li\b/i.test(text)) {
          // Already HTML: reuse the existing <li> contents, drop any old wrappers.
          items = Array.from(
            text.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi),
            (match) => match[1],
          );
        } else {
          items = text
            .split(/\r?\n/)
            .flatMap((line) =>
              // Several numbered steps typed on one line ("1. ... 2. ...").
              line.split(/\s+(?=\d{1,2}[.)]\s+\S)/),
            );
        }
        items = items
          .map((item) =>
            item
              .replace(/^\s*(?:\d{1,2}[.)]|[\u2022\u25CF\u25AA\u2013\u2014*-])\s*/, "")
              .replace(/\s+/g, " ")
              .trim(),
          )
          .filter(Boolean)
          .filter(
            (item, position, all) =>
              all.findIndex(
                (other) => other.toLowerCase() === item.toLowerCase(),
              ) === position,
          )
          .map((item) => `<li>${encodeHtmlEntities(item)}</li>`);
        return items.length ? `<ul>\n${items.join("\n")}\n</ul>` : "";
      }

      function formatComponentValue(field, value) {
        if (field.format === "date") return formatPromotionalDate(value);
        if (field.format === "html-text")
          return encodeHtmlEntities(value.replace(/\s+/g, " ").trim());
        if (field.format === "html-list")
          return buildUnorderedList(value) || value;
        return value;
      }

      const MISSING_VALUE_MESSAGE =
        "Not found in the document — enter or confirm this value.";
      const titleCaseFieldNames = new Set([
        "PreviewTitle",
        "FullViewTitle",
        "Overlay Title",
        "Toaster Title",
        "Promotional Date",
        "PromotionTitle",
      ]);

      // Title Case applies to the preview/fullview/overlay/toaster titles, the
      // promotional date and H1-sourced titles; never to descriptions.
      function isTitleCaseField(field) {
        if (field.titleCase || titleCaseFieldNames.has(field.name)) return true;
        const aliases = [
          ...(field.aliases || []),
          ...(field.sources || []).flatMap((source) => source.aliases || []),
        ].map((alias) => alias.toLowerCase());
        return (
          aliases.includes("h1") &&
          /title|headertext/i.test(field.name) &&
          !/seo|meta|alt|subtitle|description/i.test(field.name)
        );
      }

      // Adds the character counter and/or the "Corrected version" line under a
      // field value. Returns an update function for editable values.
      function attachValueTools(wrapper, field, getText) {
        let correction = null;
        let correctionText = null;
        if (isTitleCaseField(field)) {
          correction = document.createElement("div");
          correction.className = "field-correction";
          const correctionLabel = document.createElement("span");
          correctionLabel.className = "correction-label";
          correctionLabel.textContent = "Corrected version (Title Case)";
          correctionText = document.createElement("code");
          correctionText.className = "correction-text";
          correction.append(
            correctionLabel,
            correctionText,
            createCopyButton(() => correctionText.textContent),
          );
          wrapper.appendChild(correction);
        }
        let counter = null;
        if (field.maxChars) {
          counter = document.createElement("div");
          counter.setAttribute("aria-live", "polite");
          wrapper.appendChild(counter);
        }
        const update = () => {
          const text = getText();
          if (correction) {
            const corrected = toTitleCase(text);
            correctionText.textContent = corrected;
            correction.hidden = corrected === text;
          }
          if (counter) {
            const count = Array.from(text).length;
            const over = count - field.maxChars;
            counter.className = `char-count${over > 0 ? " over" : ""}`;
            counter.textContent =
              over > 0
                ? `${count}/${field.maxChars} — ⚠ ${over} character${over === 1 ? "" : "s"} over the ${field.maxChars}-character limit. Shorten this text; nothing has been cut.`
                : `${count}/${field.maxChars}`;
          }
        };
        update();
        return update;
      }

      async function copyText(text, button) {
        try {
          await navigator.clipboard.writeText(text);
        } catch (error) {
          const area = document.createElement("textarea");
          area.value = text;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          try {
            document.execCommand("copy");
          } finally {
            area.remove();
          }
        }
        const original = button.dataset.label;
        button.textContent = "Copied";
        setTimeout(() => (button.textContent = original), 1200);
      }

      function createCopyButton(getText) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "button button-secondary copy-button";
        button.dataset.label = "Copy";
        button.textContent = "Copy";
        button.addEventListener("click", () => copyText(getText(), button));
        return button;
      }

      // Final URL segment only: trims spaces, drops a pasted base URL and
      // leading/trailing/duplicate slashes, keeps the slug itself untouched.
      function normalizeUrlText(raw, urlBase) {
        let slug = raw.trim().replace(/\\/g, "/");
        const base = urlBase.replace(/\/+$/, "");
        if (slug.toLowerCase().startsWith(base.toLowerCase())) {
          slug = slug.slice(base.length);
        }
        return slug.replace(/\/{2,}/g, "/").replace(/^\/+|\/+$/g, "").trim();
      }

      function buildGeneratedUrl(urlBase, raw) {
        const slug = normalizeUrlText(raw, urlBase);
        return slug ? `${urlBase.replace(/\/+$/, "")}/${slug}` : "";
      }

      function applyUrlField(value, wrapper) {
        const generated = buildGeneratedUrl(
          value.dataset.urlBase,
          urlTextInput.value,
        );
        const copy = wrapper.querySelector(".url-copy");
        value.classList.remove("fallback", "missing");
        if (generated) {
          value.textContent = generated;
          if (!copy) {
            const button = createCopyButton(() => value.textContent);
            button.classList.add("url-copy");
            wrapper.appendChild(button);
          }
        } else {
          value.textContent = value.dataset.defaultText;
          if (value.dataset.defaultKind)
            value.classList.add(value.dataset.defaultKind);
          if (copy) copy.remove();
        }
      }

      function updateUrlText() {
        const generated = buildGeneratedUrl(
          OPTIMIZED_TEASER_BASE_URL,
          urlTextInput.value,
        );
        urlPreview.hidden = !generated;
        urlPreviewValue.textContent = generated;
        componentResults
          .querySelectorAll(".component-field-value[data-url-base]")
          .forEach((value) => applyUrlField(value, value.parentElement));
      }

      function getComponentAssetPath(assetName) {
        const basePath = componentAssetPathInput.value
          .trim()
          .replace(/\\/g, "/")
          .replace(/^\/+|\/+$/g, "");
        return basePath ? joinAssetPath(basePath, assetName) : assetName;
      }

      // The last segment of the base path is a filename prefix (e.g.
      // "ATL_MC_3825922_"), so the image name is attached directly with no "/"
      // between them. Folder separators earlier in the path are untouched.
      function joinAssetPath(basePath, assetName) {
        const cleanBase = basePath.replace(/\/+$/, "");
        const joined = /_$/.test(cleanBase)
          ? `${cleanBase}${assetName}`
          : `${cleanBase}/${assetName}`;
        // "ATL_MC_3825922_/Image" -> "ATL_MC_3825922_Image"; earlier folder
        // separators (2026/5/CRM/) are not touched.
        return joined.replace(/_\/+(?=[^/]*$)/, "_");
      }

      // Which image-path groups belong under which section of the scanned
      // document (same groups and filenames as the Image Paths page).
      const scanImageGroupsBySection = [
        { pattern: /^PROMO HUB KEY TERMS\s*:?$/i, groups: ["Provided PAT/EDS Image"] },
        { pattern: /^PLAYER INBOX\s*:?$/i, groups: ["Inbox", "Inbox Fullview"] },
        { pattern: /^TOASTER(?:\s+\[[^\]]*\])?\s*:?$/i, groups: ["Toaster"] },
        { pattern: /^OVERLAY(?:\s+\(POP-UP SCREEN\))?\s*:?$/i, groups: ["Overlay"] },
      ];

      function createScanImagePaths(groupNames) {
        const block = document.createElement("div");
        block.className = "scan-image-paths";
        for (const groupName of groupNames) {
          const group = assetGroups.find((item) => item.name === groupName);
          if (!group) continue;
          for (const asset of group.assets) {
            const row = document.createElement("div");
            row.className = "scan-image-path";
            const label = document.createElement("span");
            label.className = "asset-label";
            label.textContent =
              group.assets.length > 1
                ? `${group.name} \u2013 ${asset.label}`
                : `${group.name} image`;
            const path = document.createElement("code");
            path.className = "asset-path";
            path.dataset.assetName = asset.name;
            const copy = createCopyButton(() => path.textContent);
            row.append(label, path, copy);
            block.appendChild(row);
          }
        }
        return block;
      }

      function renderScanImagePaths() {
        const basePath = componentAssetPathInput.value.trim();
        resultList.querySelectorAll(".scan-image-path").forEach((row) => {
          const path = row.querySelector(".asset-path");
          const copy = row.querySelector(".copy-button");
          path.textContent = basePath
            ? getComponentAssetPath(path.dataset.assetName)
            : "Enter an asset folder path above";
          path.classList.toggle("empty", !basePath);
          copy.hidden = !basePath;
        });
      }

      function renderComponentAssetPaths() {
        renderScanImagePaths();
        componentResults
          .querySelectorAll(".component-field-value[data-asset-name]")
          .forEach((value) => {
            value.textContent = getComponentAssetPath(value.dataset.assetName);
          });
      }

      function downloadBlankImage({ width, height, filename }) {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").clearRect(0, 0, width, height);
        canvas.toBlob((blob) => {
          if (!blob) {
            showStatus("The blank PNG could not be created in this browser.");
            return;
          }
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = filename;
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }, "image/png");
      }

      dropArea.addEventListener("dragover", (event) => {
        event.preventDefault();
        dropArea.classList.add("dragging");
      });
      dropArea.addEventListener("dragleave", (event) => {
        if (!dropArea.contains(event.relatedTarget))
          dropArea.classList.remove("dragging");
      });
      dropArea.addEventListener("drop", (event) => {
        event.preventDefault();
        dropArea.classList.remove("dragging");
        const file = event.dataTransfer.files[0];
        if (file) scanFile(file);
      });
      dropArea.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          fileInput.click();
        }
      });

      async function scanFile(file) {
        reset(false);
        showStatus("Reading document…");
        try {
          const extension = file.name.split(".").pop().toLowerCase();
          if (extension === "doc") {
            throw new Error(
              "Legacy .doc files aren’t supported in the browser. Open the file in Word and save it as .docx, then upload it again.",
            );
          }

          let paragraphs;
          if (extension === "docx") {
            if (!window.JSZip)
              throw new Error(
                "The DOCX reader could not load. Check your internet connection and reload the page.",
              );
            const zip = await JSZip.loadAsync(file);
            const documentEntry = zip.file("word/document.xml");
            if (!documentEntry)
              throw new Error(
                "This file doesn’t contain a Word document body.",
              );
            const documentXml = await documentEntry.async("string");
            paragraphs = readDocxParagraphs(documentXml);
          } else {
            const text = await file.text();
            paragraphs = readTextParagraphs(text, extension);
          }

          showScannedDocument(file.name, paragraphs);
        } catch (error) {
          showStatus(
            error.message ||
              "This document could not be read. Try saving it as .docx or .txt.",
          );
        }
      }

      function scanPastedText() {
        const text = pastedTextInput.value.trim();
        if (!text) {
          showStatus("Paste promotion copy before scanning.");
          pastedTextInput.focus();
          return;
        }

        reset(false);
        showStatus("Reading pasted text…");
        try {
          const paragraphs = readTextParagraphs(text, "txt", true);
          showScannedDocument("Pasted promotion copy", paragraphs);
        } catch (error) {
          showStatus(
            error.message || "The pasted promotion copy could not be read.",
          );
        }
      }

      function showScannedDocument(filename, paragraphs) {
        currentMatches = findFields(paragraphs);
        currentParagraphs = toComponentLines(paragraphs);
        renderResults(filename, paragraphs, currentMatches);
        buildOptions.hidden = false;
        buildResults.hidden = true;
        renderCheckboxes(coreOptions, coreComponents, isCoreChecked, "core");
        const matchSummary = currentMatches.length
          ? `Found ${currentMatches.length} field${currentMatches.length === 1 ? "" : "s"}. Capitalized versions are inserted below their values.`
          : "No matching fields found. The full document is shown unchanged.";
        showStatus(matchSummary, true);
      }

      function readDocxParagraphs(xmlText) {
        const xml = new DOMParser().parseFromString(xmlText, "application/xml");
        if (xml.querySelector("parsererror"))
          throw new Error("The document’s Word XML could not be read.");
        return Array.from(xml.getElementsByTagNameNS(WORD_NS, "p")).map(
          (element) => {
            // Walk text runs and soft line breaks (Shift+Enter) in order. `text`
            // is the paragraph exactly as before; `lines` is the same text split
            // at soft breaks so labels and values on separate lines can be read.
            const lines = [""];
            for (const node of element.getElementsByTagNameNS(WORD_NS, "*")) {
              if (node.localName === "t") {
                lines[lines.length - 1] += node.textContent;
              } else if (
                node.localName === "br" &&
                !["page", "column"].includes(node.getAttributeNS(WORD_NS, "type"))
              ) {
                lines.push("");
              }
            }
            return { text: lines.join(""), lines, element };
          },
        );
      }

      // One entry per visual line, used when reading component fields.
      function toComponentLines(paragraphs) {
        return paragraphs.flatMap((paragraph) =>
          (paragraph.lines || [paragraph.text]).map((text) => ({ text })),
        );
      }

      function readTextParagraphs(text, extension, cleanMarkdown = false) {
        if (extension === "rtf") {
          text = text
            .replace(/\\'[0-9a-f]{2}/gi, " ")
            .replace(/\\par\b|\\line\b/g, "\n")
            .replace(/\\[a-z]+-?\d* ?/gi, "")
            .replace(/[{}]/g, "");
        } else if (extension === "html" || extension === "htm") {
          const parsed = new DOMParser().parseFromString(text, "text/html");
          text = parsed.body.innerText || parsed.body.textContent || "";
        }
        if (cleanMarkdown) {
          text = text.replace(/\*\*/g, "").replace(/__([^_]+)__/g, "$1");
        }
        return text
          .split(/\r?\n/)
          .map((value) => ({
            text: cleanMarkdown
              ? value.trim().replace(/\u00a0/g, " ")
              : value.trim(),
            sourceText: value,
          }));
      }

      function findFields(paragraphs) {
        const matches = [];
        let section = "";
        for (let index = 0; index < paragraphs.length; index += 1) {
          const text = paragraphs[index].text.trim();
          if (/^toaster\s*:?\s*$/i.test(text)) section = "toaster";
          const field = fields.find((candidate) =>
            candidate.pattern.test(text),
          );
          const toasterTitle =
            section === "toaster" &&
            /^\[?\s*title\s*\]?\s*(?:\[[^\]]*\])?\s*:?\s*$/i.test(text);
          if (!field && !toasterTitle) continue;

          const labelPattern = field ? field.pattern : /^\s*\[?\s*title\s*\]?/i;
          const remainder = text
            .replace(labelPattern, "")
            .replace(/^\s*(?:\[[^\]]*\]\s*)?/, "")
            .replace(/^\s*:\s*/, "")
            .trim();
          let valueIndex = index;
          let value = remainder;
          if (!value) {
            valueIndex = index + 1;
            while (
              valueIndex < paragraphs.length &&
              !paragraphs[valueIndex].text.trim()
            )
              valueIndex += 1;
            value = paragraphs[valueIndex]
              ? paragraphs[valueIndex].text.trim()
              : "";
          }
          if (value) {
            matches.push({
              name: field ? field.name : "Toaster title",
              value,
              camel: toTitleCase(value),
              valueIndex,
            });
          }
        }
        return matches;
      }

      function toTitleCase(value) {
        return value.replace(
          /(&(?:#\d+|#x[\da-f]+|[a-z][a-z\d]*);)|[\p{L}\p{N}]+(?:['\u2019][\p{L}\p{N}]+)*/giu,
          (word, entity) => {
            // Leave HTML entities (&trade;, &amp;) and number-led tokens ($5, 25K) alone.
            if (entity || /^\p{N}/u.test(word)) return word;
            if (/^[A-Z]{2,3}$/.test(word)) return word; // short acronyms (VIP, NFL)
            const lower = word.toLocaleLowerCase("en-US");
            return lower.charAt(0).toLocaleUpperCase("en-US") + lower.slice(1);
          },
        );
      }

      function renderResults(filename, paragraphs, matches) {
        resultList.replaceChildren();
        const annotationsByParagraph = new Map();
        matches.forEach((match) => {
          const annotations =
            annotationsByParagraph.get(match.valueIndex) || [];
          annotations.push(match.camel);
          annotationsByParagraph.set(match.valueIndex, annotations);
        });

        getScannedDocumentGroups(paragraphs).forEach((group) => {
          group.indexes.forEach((index) => {
          const paragraph = paragraphs[index];
          const line = document.createElement("div");
          line.className = "document-paragraph";
          if (!paragraph.text) line.classList.add("blank");
          const headingText = paragraph.text.trim().replace(/\s+/g, " ");
          if (
            sectionHeadingPatterns.some((pattern) => pattern.test(headingText))
          ) {
            line.classList.add("section-heading");
          }
          line.textContent = paragraph.text;
          resultList.appendChild(line);

          for (const annotation of annotationsByParagraph.get(index) || []) {
            const camel = document.createElement("div");
            camel.className = "camel-value";
            camel.textContent = `Checker: ${annotation}`;
            resultList.appendChild(camel);
          }
          });

          const imageSection = scanImageGroupsBySection.find((section) =>
            section.pattern.test(group.heading),
          );
          if (imageSection)
            resultList.appendChild(createScanImagePaths(imageSection.groups));
        });
        renderScanImagePaths();
        document.getElementById("filename").textContent = filename;
        document.getElementById("result-count").textContent =
          `${matches.length} FOUND`;
        results.classList.add("visible");
      }

      function getScannedDocumentGroups(paragraphs) {
        const groups = [];
        let currentGroup = null;
        paragraphs.forEach((paragraph, index) => {
          const heading = paragraph.text.trim().replace(/\s+/g, " ");
          const isSectionHeading = sectionHeadingPatterns.some((pattern) =>
            pattern.test(heading),
          );
          if (isSectionHeading) {
            currentGroup = { heading, indexes: [] };
            groups.push(currentGroup);
          } else if (!currentGroup) {
            currentGroup = { heading: "", indexes: [] };
            groups.push(currentGroup);
          }
          currentGroup.indexes.push(index);
        });

        const orderedGroups = scannedDocumentSectionOrder.flatMap((pattern) =>
          groups.filter((group) => pattern.test(group.heading)),
        );
        const promoHubGroup = orderedGroups.find((group) =>
          /^PROMO HUB KEY TERMS\s*:?$/i.test(group.heading),
        );
        if (promoHubGroup) {
          const disclaimerPattern =
            /^CASINO BONUS VALID FOR\b.*\bT&CS APPLY\.?$/i;
          const disclaimerIndex = paragraphs.findIndex((paragraph) =>
            disclaimerPattern.test(paragraph.text.trim()),
          );
          if (disclaimerIndex >= 0) {
            groups.forEach((group) => {
              group.indexes = group.indexes.filter(
                (index) =>
                  !disclaimerPattern.test(paragraphs[index].text.trim()),
              );
            });
            promoHubGroup.indexes.push(disclaimerIndex);
          }
        }

        return orderedGroups;
      }

      function showStatus(message, success = false) {
        statusBox.textContent = message;
        statusBox.classList.toggle("success", success);
        statusBox.classList.add("visible");
      }

      function reset(show = true) {
        results.classList.remove("visible");
        statusBox.classList.remove("visible", "success");
        resultList.replaceChildren();
        componentResults.replaceChildren();
        buildOptions.hidden = true;
        buildResults.hidden = true;
        currentParagraphs = [];
        currentMatches = [];
        if (show) {
          fileInput.value = "";
          pastedTextInput.value = "";
          setInputMode("file");
        }
      }

      // ---- Light / dark theme toggle ----
      (function setupThemeToggle() {
        const root = document.documentElement;
        const toggle = document.getElementById("theme-toggle");
        const sync = () => {
          const dark = root.getAttribute("data-theme") === "dark";
          toggle.setAttribute(
            "aria-label",
            dark ? "Switch to light mode" : "Switch to dark mode",
          );
        };
        sync();
        toggle.addEventListener("click", () => {
          const next =
            root.getAttribute("data-theme") === "dark" ? "light" : "dark";
          root.setAttribute("data-theme", next);
          try {
            localStorage.setItem("fieldcase-theme", next);
          } catch (e) {}
          sync();
        });
      })();
