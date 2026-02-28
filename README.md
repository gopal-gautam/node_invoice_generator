# Node.js PDF Invoice Generator

A lightweight, pixel-perfect invoice generator using Node.js, Puppeteer, and Handlebars. It reads invoice data from a YAML configuration file, injects it into an HTML template, and renders a properly sized A4 PDF.

## Requirements

- [Node.js](https://nodejs.org/) (v16+ recommended)
- Optional: Google Chrome or Chromium (Puppeteer will install its own binary by default)

## Setup

1. **Clone the repository** and navigate to the folder.
2. **Install dependencies**:
   ```bash
   npm install
   ```

## Usage

This project is completely driven by YAML configuration files.

1. **Create your invoice data configuration**. You can duplicate and rename the included `sample.yml` (for example, `my_invoice.yml`), and fill out your specific sender, recipient, items, and bank details.
2. **Run the generator**:
   ```bash
   node generate.js my_invoice.yml
   ```
3. Your formatted PDF will be generated in the same directory, dynamically named based on your input file and the invoice date (e.g. `my_invoice_invoice_01-01-2026.pdf`).

> **Note:** Real `.yml` and `.pdf` files are ignored by `.gitignore` by default to prevent accidentally committing sensitive billing or personal information to your repository.

## Customizing the Template

The invoice aesthetic, layout, and colors are defined in `template.html`.

- **To adjust the theme**: Open `template.html` and modify the inline `<style>` tag. The background swoops are created using CSS `clip-path` and `linear-gradient` properties (`.header-bg` and `.footer-bg`).
- **To adjust layout/columns**: The templates utilize Handlebars syntax `{{placeholder}}`. You can edit the main `<table>` sections inside `template.html` and adjusting your properties within the yaml file.

## Built With

- **[Puppeteer](https://pptr.dev/)**: For headless PDF generation with perfect CSS rendering support.
- **[Handlebars](https://handlebarsjs.com/)**: For dynamic HTML templating.
- **[js-yaml](https://github.com/nodeca/js-yaml)**: For reading human-readable configuration files.

## License
MIT
