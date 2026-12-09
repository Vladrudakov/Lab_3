import type { ZudokuConfig } from "zudoku";

const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const basePath =
  process.env.ZUDOKU_BASE_PATH ??
  (process.env.GITHUB_ACTIONS && repoName && !repoName.endsWith(".github.io")
    ? `/${repoName}`
    : undefined);

const config: ZudokuConfig = {
  basePath,
  site: {
    title: "Hotel Booking API",
    showPoweredBy: false,
    footer: {
      copyright: `© ${new Date().getFullYear()} Vlad Rudakov — Hotel Booking System API`,
      position: "center",
      social: [
        {
          label: "GitHub",
          href: "https://github.com/Vladrudakov/hotel-booking-api",
          icon: "github",
        },
      ],
    },
  },
  metadata: {
    title: "%s | Hotel Booking API",
    defaultTitle: "Hotel Booking System API Documentation",
    description:
      "OpenAPI 3.0.3 specification, TypeScript Fetch SDK, and interactive developer documentation for the Hotel Booking System API.",
    authors: ["Vlad Rudakov"],
  },
  redirects: [{ from: "/", to: "/installation" }],
  navigation: [
    {
      type: "category",
      label: "Documentation",
      icon: "book-open",
      items: [
        {
          type: "doc",
          file: "installation",
          label: "Installation",
          icon: "download",
        },
        {
          type: "doc",
          file: "authorization",
          label: "Authorization",
          icon: "key-round",
        },
        {
          type: "doc",
          file: "about",
          label: "About",
          icon: "info",
        },
      ],
    },
    {
      type: "link",
      to: "/api",
      label: "API Reference",
      icon: "code",
    },
    {
      type: "link",
      to: "/about",
      label: "About",
      icon: "user",
    },
  ],
  apis: [
    {
      type: "file",
      input: "./apis/openapi.yaml",
      path: "/api",
      options: {
        expandAllTags: true,
        schemaDownload: {
          enabled: true,
          fileName: "hotel-booking-openapi",
        },
      },
    },
  ],
  docs: {
    files: "/pages/**/*.{md,mdx}",
  },
  search: {
    type: "pagefind",
  },
  syntaxHighlighting: {
    languages: [
      "bash",
      "shellscript",
      "http",
      "json",
      "typescript",
      "javascript",
      "yaml",
      "tsx",
      "jsx",
      "python",
      "go",
      "java",
      "csharp",
      "php",
      "ruby",
    ],
  },
};

export default config;
