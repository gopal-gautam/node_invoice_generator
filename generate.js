const fs = require('fs');
const yaml = require('js-yaml');
const handlebars = require('handlebars');
const puppeteer = require('puppeteer');
const path = require('path');

async function generateInvoice() {
    try {
        // Read input file from arguments
        let inputFile = process.argv[2] || 'invoice.yml';
        if (!inputFile.endsWith('.yml') && !inputFile.endsWith('.yaml')) {
            inputFile += '.yml';
        }

        // Read YAML data
        const yamlData = fs.readFileSync(path.join(__dirname, inputFile), 'utf8');
        const data = yaml.load(yamlData);

        // Derive output filename from input
        const basename = path.basename(inputFile, '.yml');
        const safeDate = (data.date || '').replace(/\//g, '-');
        const outputFile = `${basename}_invoice${safeDate ? '_' + safeDate : ''}.pdf`;

        // Read HTML template
        const templateHtml = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');

        // Compile template with Handlebars
        const template = handlebars.compile(templateHtml);
        const finalHtml = template(data);

        // Launch Puppeteer
        const browser = await puppeteer.launch({
            headless: 'new'
        });
        const page = await browser.newPage();

        // Set content and wait for fonts to load
        await page.setContent(finalHtml, { waitUntil: 'networkidle0' });

        // Generate PDF
        await page.pdf({
            path: path.join(__dirname, outputFile),
            format: 'A4',
            printBackground: true,
            margin: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0
            }
        });

        await browser.close();
        console.log(`Invoice generated successfully: ${outputFile}`);
    } catch (error) {
        console.error('Error generating invoice:', error);
    }
}

generateInvoice();
