window.componentCatalog = {
  "optimized-teaser": {
    name: "Optimized Teaser",
    fields: [
      {
        name: "link-url",
        aliases: ["cta"],
        urlBase: "!!M2.Portal/myaccount/promotions/casino/",
        fallback: "Use the ticket CTA Smartlink.",
      },
      {
        name: "Background Image",
        assetName: "ODR - Teaser BG Image - 900x450",
      },
      { name: "QA filter", fallback: "QueryString.Get('qa')='z'" },
    ],
  },
  mpp: {
    name: "MPP",
    fields: [
      {
        name: "PromotionTitle",
        sources: [
          {
            section: "promo landing page(?:\\s+\\(mpp\\))?",
            aliases: [
              "promo landing page promotion name",
              "promotion name",
              "promo landing page title",
            ],
          },
          {
            section: "promo hub key terms",
            aliases: ["promo hub key terms h1", "promo hub title", "h1"],
          },
        ],
      },
      {
        name: "Image",
        fallback: "Add the Sitecore Media URL for the MPP creative (V2 top image: 1080 x 486).",
      },
      {
        name: "Promotional Date",
        format: "date",
        sources: [
          {
            section: "promo landing page(?:\\s+\\(mpp\\))?",
            aliases: [
              "promotion dates",
              "promotion date",
              "promotion date(s)",
              "promotional dates",
              "promotional date",
              "promo dates",
              "promo date",
            ],
          },
        ],
      },
      {
        name: "Promotion Description",
        format: "html-text",
        sources: [
          {
            section: "promo landing page(?:\\s+\\(mpp\\))?",
            aliases: [
              "promo landing page description",
              "promotion description",
              "description",
            ],
          },
        ],
      },
      {
        name: "How to Participate",
        format: "html-list",
        sources: [
          {
            section: "promo landing page(?:\\s+\\(mpp\\))?",
            aliases: ["how to participate", "how it works"],
            collectValues: true,
            stopBefore: [
              "^(?:important details|more info|terms and conditions)\\s*:?$",
              "^\\[?\\s*cta\\s*\\]?$",
            ],
          },
        ],
        fallback: "Add the approved How to Participate copy.",
      },
    ],
  },
  "rest-id": {
    name: "REST ID",
    fields: [
      { name: "CommonTitle", fallback: "not yet added" },
      { name: "CommonDescription", fallback: "not yet added" },
      { name: "CommonTermsAndConditions", fallback: "not yet added" },
      { name: "PreviewTitle", aliases: ["preview title"], section: "player inbox" },
      { name: "PreviewDescription", aliases: ["preview description"], section: "player inbox" },
      {
        name: "PreviewImage",
        assetName: "Inbox_short_50x50",
      },
      { name: "FullViewTitle", aliases: ["fullview title", "full view title"], section: "player inbox" },
      {
        name: "FullViewDescription",
        aliases: ["fullview description", "full view description"],
        section: "player inbox",
      },
      {
        name: "FullViewImage",
        assetName: "Inbox-Detail-690x246",
      },
      { name: "Overlay Title", aliases: ["overlay title"], section: "overlay(?:\\s+\\(pop-up screen\\))?" },
      { name: "Overlay Description", aliases: ["overlay description"], section: "overlay(?:\\s+\\(pop-up screen\\))?" },
      { name: "Overlay CTA", aliases: ["overlay cta", "cta"], section: "overlay(?:\\s+\\(pop-up screen\\))?" },
      {
        name: "Overlay Image",
        assetName: "Overlay EDS-840x246",
      },
      { name: "Toaster Title", aliases: ["toaster title", "title"], section: "toaster", maxChars: 30 },
      {
        name: "Toaster Description",
        aliases: ["toaster description", "description"],
        section: "toaster",
        maxChars: 65,
      },
      { name: "Toaster CTA", aliases: ["toaster cta", "cta"], section: "toaster" },
      { name: "Toaster Image", assetName: "Toaster-65x65" },
    ],
  },  
  "pat-eds": {
    name: "PAT and EDS",
    fields: [
      {
        name: "Promotion Title / Transaction Description",
        titleCase: true,
        // Always the H1 under PROMO HUB KEY TERMS, never the hero H1.
        sources: [
          {
            section: "promo hub key terms",
            aliases: ["promo hub key terms h1", "promo hub title", "promo hub h1", "h1"],
          },
        ],
      },
      {
        name: "Introduction Text",
        aliases: ["promo teaser section", "teaser section"],
      },
      { name: "Hook", aliases: ["prize message"] },
      {
        name: "KeyTermsAndConditions",
        aliases: ["promo hub summary", "short summary"],
      },
      {
        name: "How It Works steps",
        // Everything under the HOW IT WORKS TAB heading (OPT IN / PLAY / EARN
        // titles with their copy). The older "How It Works" label is a backup.
        sources: [
          { section: "how it works tab", wholeSection: true },
          { aliases: ["how it works"] },
        ],
        fallback: "Copy the How It Works steps; title formatting depends on promo type.",
      },
      {
        name: "Overview image",
        assetName: "Promohub Tiles-800x360",
        fallback: "EDS Rewards may use Promohub Reward Tiles-800x360_ instead.",
      },
    ],
  },
  "static-tile": {
    name: "Static Tile",
    fields: [
      {
        name: "Title",
        sources: [
          {
            section: "promo landing page(?:\\s+\\(mpp\\))?",
            aliases: [
              "promo landing page promotion name",
              "promotion name",
              "promo landing page title",
            ],
          },
          {
            section: "promo hub key terms",
            aliases: ["promo hub key terms h1", "promo hub title", "h1"],
          },
        ],
      },
      {
        name: "KeyTermsAndConditions",
        aliases: ["promo hub summary", "short summary"],
      },
      { name: "EligibilityCriteriaInfo", aliases: ["eligibility criteria"] },
      {
        name: "TeaserImage",
        assetName: "Promohub Tiles-800x360",
        fallback: "Use this asset from the Creatives download.",
      },
      {
        name: "CTA and CTA type",
        aliases: ["cta", "primary cta", "more info cta"],
        fallback: "Use PrimaryCTA for Opt In; otherwise use MoreInfoCTA (e.g. Learn More, Play Now, Claim Now).",
      },
      { name: "data-offer-id", aliases: ["eds id", "pat id"] },
      { name: "OfferBadge", aliases: ["offer badge"] },
      {
        name: "Filter Condition",
        fallback: "Add the QA filter from the ticket; it is not normally in the copy document.",
      },
    ],
  },
  "landing-page": {
    name: "Landing Page",
    fields: [
      { name: "Hero image alt text", aliases: ["h1", "promo hub h1", "h2"] },
      {
        name: "CTA text and Smartlink",
        aliases: ["cta"],
        fallback: "Replace the CTA HTML href with the supplied Smartlink; change REGISTER / SIGN UP NOW to SIGN UP.",
      },
      {
        name: "Steps",
        aliases: ["how it works"],
        fallback: "Add the ACQ 1-2-3 steps from Copy.",
      },
      {
        name: "Terms and Conditions",
        aliases: ["terms and conditions", "full terms and conditions"],
      },
      {
        name: "Hero creative URLs",
        fallback: "Static: bg 2048 x 800, img 1080 x 515, mobile-bg 1080 x 1080. Get media URLs from the uploaded creative.",
      },
    ],
  },
  "casino-carousel": {
    name: "Casino Carousel",
    fields: [
      { name: "Title", aliases: ["carousel h1", "h1"] },
      { name: "Subtitle", aliases: ["carousel h2", "h2"] },
      {
        name: "Image",
        fallback: "Use the supplied 605 x 328 creative or a blank 605 x 328 image if none is supplied.",
        blankImage: {
          width: 605,
          height: 328,
          filename: "blank-605x328.png",
        },
      },
      {
        name: "Background: Image",
        assetName: "Casino Carousel-1920x560",
      },
      {
        name: "CTA Title and link URLs",
        aliases: ["cta", "cta title"],
        fallback: "Use the ticket CTA and Smartlink for CTA link, Teaser link, CTA Native link, and Teaser Native link.",
      },
      {
        name: "Alignment and QA filter",
        fallback: "Set alignment and the ticket QA filter; device-specific creative may need separate variants.",
      },
    ],
  },
  "wof-carousel": {
    name: "WOF Carousel",
    fields: [
      { name: "TeaserTitle", aliases: ["carousel h1", "h1"] },
      { name: "SubTitle", aliases: ["carousel h2", "h2"] },
      {
        name: "Text Fields / TeaserContent",
        aliases: ["carousel description", "description"],
      },
      { name: "CTA and links", aliases: ["cta"], fallback: "Use the same ticket CTA for CTA, TeaserLink, and TeaserNativeLink." },
      { name: "Background Image", fallback: "Use the 480 x 200 asset." },
      { name: "DesktopImage", fallback: "Use the 1600 x 450 asset." },
      { name: "Filter", fallback: "Add a preview filter for the new build. Display limit is six slides." },
    ],
  },
  "casino-module": {
    name: "Casino Module",
    fields: [
      { name: "Title / cabinettitle", aliases: ["casino module title", "title"] },
      { name: "CabinetModuleDescription", aliases: ["description"] },
      { name: "Category ID", fallback: "Check the ticket-specific category ID in Workfront." },
      { name: "FullTakeOverStaticBackgroundImage", fallback: "Use the supplied 749 x 503 asset." },
      { name: "CabinetModuleLogo", fallback: "Use the supplied Logo asset." },
    ],
  },
  "game-premiere-overlay": {
    name: "Game Premiere Overlay",
    fields: [
      { name: "headerText", aliases: ["promo hub title", "promo hub h1", "h1"] },
      { name: "ImagesAndText titles", aliases: ["subtitle", "h1", "h2"] },
      { name: "Overlay animation / game images / video", fallback: "Use the ticket creatives: 360 x 640 GIF, To-the-side-Image-1280x720, MP4, and/or Centered-Image-1280x720." },
      { name: "Steps", aliases: ["how it works"] },
      { name: "playnowCTA / Game Smartlink", aliases: ["cta"], fallback: "Add the Game Smartlink." },
      { name: "MoreInfo / Terms and Conditions", aliases: ["terms and conditions", "full terms and conditions"] },
      { name: "sourceType / sourceId", fallback: "Use the PAT/EDS ID. If there is no PAT/EDS ID, sourceType is Static and sourceId is blank." },
    ],
  },
  "odr-banner": {
    name: "ODR Banner",
    fields: [
      { name: "Title", fallback: "A single space is required." },
      { name: "Links (4)", fallback: "Set all four links to the MPP Smartlink or ticket URL." },
      {
        name: "Background image",
        assetName: "ODR Teaser BG Image - 900x450",
        fallback: "Check Show background image.",
      },
      { name: "Scheduling", fallback: "Clear Publish / Unpublish and check Never Publish; ODR banners must be scheduled." },
    ],
  },
  stories: {
    name: "Stories",
    fields: [
      { name: "Title", aliases: ["promo hub title", "promo hub h1", "h1"] },
      {
        name: "StoryContent CSS backgroundImage",
        assetName: "1080x1920-Stories",
      },
      {
        name: "StoryThumbnailImage",
        assetName: "Toaster-65x65",
        fallback: "Story-Toaster-65x65 may be used instead.",
      },
      { name: "StoryContent CTA HTML", aliases: ["cta"] },
      { name: "QA filter / Story selection", fallback: "Set Condition to the QA filter and select the new StoryContent. Available only on Borgata NJ per guide." },
    ],
  },
  "video-banner": {
    name: "Video Banner",
    fields: [
      { name: "ImageOrVideoUrl", fallback: "Use the supplied MP4 media URL." },
      { name: "ImageThumbnail", fallback: "Use the supplied 1200 x 300 image." },
      { name: "LaunchURL > Url", fallback: "Use the exclusive-games Smartlink for Featured games tagged Exclusive; otherwise use the game launch Smartlink." },
      { name: "V2 fields (if requested)", fallback: "Set videotilev2backgroundimage and videotileversion = V2 only when requested." },
    ],
  },
  "poker-banners": {
    name: "Banners",
    fields: [
      { name: "HTML anchor href", fallback: "Use the ticket's final URL." },
      { name: "Big Banner image src", fallback: "Use the 545 x 60 creative's Sitecore Media URL." },
      { name: "Exit Banner image src", fallback: "Use the 336 x 280 creative's Sitecore Media URL." },
      { name: "Exit Banner with CTA image src", fallback: "Use the 336 x 280 creative's Sitecore Media URL." },
    ],
  },
  "client-overlay": {
    name: "Client Overlay",
    fields: [
      { name: "Title", aliases: ["poker tile title", "promo hub title", "h1"] },
      { name: "Description", aliases: ["poker tile subtitle", "promo hub summary"] },
      {
        name: "BackgroundImage",
        assetName: "Client Overlay-600x360.jpg",
        fallback: "Use the supplied equivalent if the filename differs.",
      },
      {
        name: "ActorImage",
        assetName: "Client Overlay png-192x186.png",
        fallback: "Use the supplied equivalent if the filename differs.",
      },
      { name: "CTA URL / Link Text", aliases: ["cta"] },
      { name: "TermsAndConditions / QA Filter", aliases: ["terms and conditions"], fallback: "Retain existing T&Cs and add the ticket QA filter." },
    ],
  },
  "mobile-banner": {
    name: "Mobile Banner",
    fields: [
      { name: "BackgroundImage", fallback: "Use the 980 x 134 asset." },
      { name: "CTA URL", fallback: "Use the Tournament Page Smartlink." },
      { name: "CTA data-purl", fallback: "Use the clean Tournament Page URL." },
      { name: "QA filter", fallback: "Add a QA preview filter for new builds." },
    ],
  },
  "desktop-plp": {
    name: "PLP Desktop",
    fields: [
      { name: "Title", aliases: ["poker tile title"] },
      { name: "Description", aliases: ["poker tile subtitle"] },
      { name: "BackgroundImage", fallback: "Use the 500 x 300 asset." },
      { name: "CTA / TermsAndConditions", aliases: ["cta", "terms and conditions"] },
      { name: "OptInRequired / OptInText", fallback: "If opt-in applies, check OptInRequired and use OPT IN." },
      { name: "ErrorCTA / data-purl", fallback: "Use the Tournament Page or PromoHub Smartlink and its clean URL." },
      { name: "PromotionalId / Source / QA filter", fallback: "For opt-in, use PAT ID and Source = Promos; add the ticket QA filter." },
    ],
  },
  "mobile-plp": {
    name: "PLP Mobile",
    fields: [
      { name: "Title", fallback: "A single space is required." },
      { name: "Description", aliases: ["poker tile subtitle"] },
      { name: "BackgroundImage", fallback: "Use the 345 x 511 asset." },
      { name: "ForegroundImage", fallback: "Use the 395 x 176 asset." },
      { name: "CTA / TermsAndConditions", aliases: ["cta", "terms and conditions"] },
      { name: "Opt-in, PAT ID, ErrorCTA and filter", fallback: "Follow the Desktop PLP opt-in rules; CTA and ErrorCTA data-purl use the full URL." },
    ],
  },
  "poker-carousel": {
    name: "Poker Carousel",
    fields: [
      { name: "Title", aliases: ["carousel h1", "h1"] },
      { name: "Subtitle", aliases: ["carousel h2", "h2"] },
      { name: "Image", fallback: "Use Carousel PNG-605x328; if the baked 1210 x 328 image is available, use a blank 605 x 328 PNG instead." },
      { name: "BackgroundImage", assetName: "Poker Carousel-1210x328" },
      { name: "Links / QA filter", aliases: ["cta"], fallback: "Use the MPP or Tournament Page Smartlink when available; otherwise follow the CTA guide. Add QA filter." },
    ],
  },
  "partypoker-carousel": {
    name: "partypoker Carousel",
    fields: [
      { name: "Data > Text", aliases: ["carousel h1", "carousel h2", "promo hub summary"] },
      { name: "Image", fallback: "Use the Side Carousel-600x223 asset." },
      { name: "Title", aliases: ["promo hub title", "promo hub h1", "h1"] },
      { name: "ImageLink / TitleLink URL and text", aliases: ["cta"], fallback: "Use supplied dictionary link text (e.g. Learn More) and the carousel URL; confirm TitleLink URL with the ticket because the guide's instruction is inconsistent." },
      { name: "Image Overlay", fallback: "For PC banner overlay, use Main Carousel-780x460." },
      { name: "QA filter", fallback: "Add the QA filter and add the carousel URL key via Configure Keys." },
    ],
  },
  "tournament-page": {
    name: "Tournament Page",
    fields: [
      { name: "SEO Title", aliases: ["promo hub title", "promo hub h1", "h1"] },
      { name: "SEO Description", aliases: ["subtitle", "promo hub summary"] },
      { name: "Synopsis image", fallback: "Use Poker Tiles-640x320." },
      { name: "Synopsis title / description", aliases: ["poker tile title", "poker tile subtitle"] },
      { name: "MainContent1 image", fallback: "Use the Promo Landing Page main image (MPP 1080 x 486)." },
      { name: "MainContent1 title / dates / description / CTA", aliases: ["promo landing page title", "promo landing page description", "cta"] },
      { name: "Side navigation Smartlink / LinkText", fallback: "Use Tournament Page Smartlink and Promo Name in Camel Case." },
      { name: "QA filter / publishing date", fallback: "Add QA filters to page and side navigation; set the same publishing date." },
    ],
  },
  "core-domain": {
    name: "Core Domain",
    fields: [
      { name: "MetaTitle", aliases: ["page title"] },
      { name: "MetaDescription", aliases: ["meta description"] },
      { name: "H2Header", aliases: ["h1"] },
      { name: "Text", aliases: ["body text"] },
      {
        name: "State / sport / league URL and components",
        fallback: "Use the ticket Google Doc URL and update the matching Whitelabel, Nationwide, and National components. BetMGM ON also needs the Whitelabel component in cms.prod.env.works.",
      },
    ],
  },
  "horse-racing-schedule": {
    name: "Horse Racing Schedule",
    fields: [
      { name: "Background Image / DesktopImage", fallback: "Upload the supplied creatives to the Horse Racing Media Library folder." },
      { name: "Displayed dates", aliases: ["start date", "end date"] },
      {
        name: "Upcoming slots",
        fallback: "Nine slots (upcoming through upcoming9). Edit only ended carousels; schedule start one day before and end one day after the creative dates.",
      },
    ],
  },
  "mai-journey": {
    name: "MAI Journey",
    fields: [
      { name: "Journey components", fallback: "Create NOT-REGISTERED, NOT-DEPOSITED, and NOT-WAGERED; use uppercase names with ticket words separated by underscores." },
      { name: "step-1 / registration copy", aliases: ["step 1", "register"], fallback: "Step 1 CTA is Claim Offer; deposit amount comes from the ticket." },
      { name: "step-2 / deposit copy", aliases: ["step 2", "deposit"], fallback: "Step 2 CTA is Claim Offer." },
      { name: "step-3 / bet copy", aliases: ["step 3"], fallback: "CTA is Bet Now; sport slug and eligible team/league/event details are ticket-specific." },
      { name: "Overlay tracker IDs / filters", fallback: "Use state-specific tracker IDs from the ticket spreadsheet and unique QA filters suffixed -1, -2, -3." },
      { name: "Data > Image", fallback: "Use the supplied 750 x 480 image on all three components." },
    ],
  },
  marquee: {
    name: "Marquee",
    fields: [
      { name: "Link URL / NativeLink URL", aliases: ["cta"], fallback: "Use the CTA guide; NativeLink URL matches Link URL." },
      { name: "Image", fallback: "Use Marquee Image_560x280." },
      { name: "Item name / QA filter", fallback: "Name without spaces (URL or ticket name with hyphens); add QueryString.Get('qa')='manila' for a new item." },
    ],
  },
  "mission-page": {
    name: "Mission Page",
    fields: [
      { name: "ForallCompletedDescription / promotion name", aliases: ["promo hub title", "h1"] },
      { name: "MPP description / Terms", aliases: ["promo landing page description", "terms and conditions"] },
      { name: "Teaser images", fallback: "Img_mobile_src 1057 x 705; Img_src 1057 x 705; Lockup_src 1050 x 823." },
      { name: "Per-card backgrounds / icon", fallback: "carousel_bg and carousel_expired_bg 630 x 896; challenge_icon 649 x 648; challenge_success_overlay_bg_src 630 x 896." },
      { name: "Per-card text / dates / CTA", fallback: "Use supplied descriptions and dates. headline_1 is promotion name in ALL CAPS; headline_2 is mission number in ALL CAPS; cta_ur depends on ticket state/brand." },
      { name: "Detail images", fallback: "detail_bg is 1057 x 705. Add lower description copy from its separate document." },
    ],
  },
  voucher: {
    name: "Voucher",
    fields: [
      { name: "Title", aliases: ["voucher title", "promo landing page title", "title"] },
      { name: "Text / description", aliases: ["voucher description", "description"] },
      { name: "cta_login_label / cta_label", aliases: ["cta"] },
      { name: "step_1 Title / Text", aliases: ["step 1", "how it works"] },
      { name: "end_date_utc / cta_url", aliases: ["end date"], fallback: "Use the ticket date and state-specific registration or supplied CTA URL." },
      { name: "Header images", fallback: "Image_mobile_src 750 x 300; Image_src 955 x 291. Use Media Library URLs." },
      { name: "Terms", aliases: ["terms and conditions", "full terms and conditions"], fallback: "Terms title is ALL CAPS with no trailing colon." },
    ],
  },
};
