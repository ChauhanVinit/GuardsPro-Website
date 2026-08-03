"use client";

import { useEffect } from "react";

export default function PrivacyConsent() {
  useEffect(() => {
    (function () {
      const copy = {
        title: "Cookie Settings",
        intro:
          "We use cookies to enhance your experience, analyze site traffic and deliver personalized content.",

        reject: "Reject all",
        customize: "Customize",
        accept: "Accept all",
        save: "Save Preferences",

        categories: {
          essential: {
            title: "Necessary",
            description: "Enables security and basic functionality."
          },
          functionality: {
            title: "Preferences",
            description: "Enables personalized content and settings."
          },
          analytics: {
            title: "Analytics",
            description: "Enables tracking of performance."
          },
          advertising: {
            title: "Marketing",
            description: "Enables ads personalization and tracking."
          },
          marketing: {
            title: "Marketing",
            description: "Enables ads personalization and tracking."
          }
        }
      };

      function setText(el, value) {
        if (!el || !value) return;
        if (el.textContent.trim() !== value) el.textContent = value;
      }

      function getBanner() {
        return document.getElementById("termsfeed-pc1-notice-banner");
      }

      function getButtonsWrap(banner) {
        return banner.querySelector(".termsfeed-pc1-notice-banner-buttons");
      }

      function ensureCustomizeButton(banner) {
        const buttonsWrap = getButtonsWrap(banner);
        if (!buttonsWrap) return null;

        let customizeButton = document.getElementById(
          "termsfeed_privacy_consent_banner_button_customize"
        );

        if (!customizeButton) {
          customizeButton = document.createElement("button");
          customizeButton.id =
            "termsfeed_privacy_consent_banner_button_customize";
          customizeButton.type = "button";
          customizeButton.className =
            "termsfeed-pc1-notice-banner-footer-customize-button";
          customizeButton.textContent = copy.customize;

          const acceptButton = document.getElementById(
            "termsfeed_privacy_consent_banner_button_accept_all"
          );

          if (acceptButton) {
            buttonsWrap.insertBefore(customizeButton, acceptButton);
          } else {
            buttonsWrap.appendChild(customizeButton);
          }
        }

        return customizeButton;
      }

      function reorderButtons(banner) {
        const buttonsWrap = getButtonsWrap(banner);
        if (!buttonsWrap) return;

        const rejectButton = document.getElementById(
          "termsfeed_privacy_consent_banner_button_reject_all"
        );
        const customizeButton = ensureCustomizeButton(banner);
        const acceptButton = document.getElementById(
          "termsfeed_privacy_consent_banner_button_accept_all"
        );
        const saveButton = document.getElementById(
          "termsfeed_privacy_consent_notice_banner_save_preferences_button"
        );

        [rejectButton, customizeButton, acceptButton, saveButton].forEach(
          (button) => {
            if (button) buttonsWrap.appendChild(button);
          }
        );
      }

      function updateText(banner) {
        setText(
          banner.querySelector(
            ".termsfeed-pc1-notice-banner-content-weusecookies-title"
          ),
          copy.title
        );
        setText(
          banner.querySelector(
            ".termsfeed-pc1-notice-banner-content-weusecookies-text-purposes"
          ),
          copy.intro
        );
        setText(
          document.getElementById(
            "termsfeed_privacy_consent_banner_button_reject_all"
          ),
          copy.reject
        );
        setText(
          document.getElementById(
            "termsfeed_privacy_consent_banner_button_accept_all"
          ),
          copy.accept
        );
        setText(
          document.getElementById(
            "termsfeed_privacy_consent_notice_banner_save_preferences_button"
          ),
          copy.save
        );
        setText(ensureCustomizeButton(banner), copy.customize);
      }

      function updateVendorRow(categoryKey) {
        const data = copy.categories[categoryKey];
        if (!data) return;

        const row = document.getElementById(
          "termsfeed_pc1_notice_banner_vendor_category_" + categoryKey
        );
        if (!row) return;

        setText(
          row.querySelector(".custom-toggle-label-property-name"),
          data.title
        );

        let description = row.querySelector(".tfpc-vendor-description");
        if (!description) {
          description = document.createElement("span");
          description.className = "tfpc-vendor-description";
          const label = row.querySelector(".custom-toggle-label");
          if (label) label.appendChild(description);
        }
        setText(description, data.description);
      }

      function updateVendors() {
        Object.keys(copy.categories).forEach(updateVendorRow);

        const advertising = document.getElementById(
          "termsfeed_pc1_notice_banner_vendor_category_advertising"
        );
        const marketing = document.getElementById(
          "termsfeed_pc1_notice_banner_vendor_category_marketing"
        );
        if (advertising && marketing) advertising.style.display = "none";
      }

      function openPreferences(event) {
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
        const banner = getBanner();
        if (!banner) return;

        banner.classList.add("tfpc-preferences-open");
        updateText(banner);
        updateVendors();

        const saveButton = document.getElementById(
          "termsfeed_privacy_consent_notice_banner_save_preferences_button"
        );
        if (saveButton) saveButton.style.display = "";
      }

      function bindEvents(banner) {
        if (banner.dataset.tfpcCustomBound === "1") return;
        banner.dataset.tfpcCustomBound = "1";

        const customizeButton = ensureCustomizeButton(banner);
        if (customizeButton) {
          customizeButton.addEventListener("click", openPreferences);
        }

        const saveButton = document.getElementById(
          "termsfeed_privacy_consent_notice_banner_save_preferences_button"
        );
        if (saveButton) {
          saveButton.addEventListener("click", () => {
            const b = getBanner();
            if (b) b.classList.remove("tfpc-preferences-open");
          });
        }
      }

      function setup() {
        const banner = getBanner();
        if (!banner) return false;

        updateText(banner);
        updateVendors();
        reorderButtons(banner);
        bindEvents(banner);
        return true;
      }

      const finder = new MutationObserver(() => {
        if (setup()) {
          finder.disconnect();
          keepInSync();
        }
      });

      finder.observe(document.documentElement, {
        childList: true,
        subtree: true
      });

      if (setup()) {
        finder.disconnect();
        keepInSync();
      }

      function keepInSync() {
        const banner = getBanner();
        if (!banner) return;

        const sync = new MutationObserver(() => {
          sync.disconnect();
          updateText(banner);
          updateVendors();
          sync.observe(banner, {
            childList: true,
            subtree: true,
            characterData: true
          });
        });

        sync.observe(banner, {
          childList: true,
          subtree: true,
          characterData: true
        });
      }
    })();
  }, []);

  return null;
}