const http = require('http');
const url = require('url');
const fs = require('fs');

const calculatorPath = '/';
const stylesPath = '/styles.css';
const clientValidationPath = '/clientValidation.js';

function generateHTML(title, body) {
    return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>${title}</title>
        </head>
        <body>
            ${body}
        </body>
        </html>
    `;
}

const PORT = 8080;

const server = http.createServer((req, res) => {
    const { query, pathname } = url.parse(req.url, true);
    const { arg1, arg2, operation } = query;

    const hasAllParams = arg1 && arg2 && operation;
    const paramsMissing = (!arg1 || !arg2 || !operation) && pathname !== calculatorPath;

    if (pathname === calculatorPath) {
        if (hasAllParams) {
            const num1 = Number(arg1);
            const num2 = Number(arg2);

            if (isNaN(num1) || isNaN(num2)) {
                res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(generateHTML('Error', '<h1>Error: invalid arguments.</h1>'));
                return;
            }

            let result;
            switch (operation) {
                case 'add':
                    result = num1 + num2;
                    break;
                case 'subtract':
                    result = num1 - num2;
                    break;
                case 'multiply':
                    result = num1 * num2;
                    break;
                case 'divide':
                    if (num2 === 0) {
                        res.writeHead(400, {'Content-Type': 'text/html; charset=utf-8'});
                        res.end(generateHTML('Error', '<h1>Error: division by zero.</h1>'))
                        return;
                    }
                    result = num1 / num2;
                    break;
                default:
                    res.writeHead(400, {'Content-Type': 'text/html; charset=utf-8'});
                    res.end(generateHTML('Error', '<h1>Error: invalid operation.</h1>'));
                    return;
            }

            res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
            res.end(generateHTML('Success', `<p>First number: ${num1}</p><p>Second number: ${num2}</p><p>Operation: ${operation}</p><p>Result: ${result}</p>`));
        }
        else if (paramsMissing) {
            res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(generateHTML('Error', '<h1>Error: missing arguments.</h1>'));
            return;
        }
        else { // no parameters -> serve the form
            fs.readFile('form.html', (err, data) => {
                if (err) {
                    res.writeHead(500, {'Content-Type': 'text/html; charset=utf-8'});
                    res.end(generateHTML('Error', '<h1>Error: unable to load the form.</h1>'));
                    return;
                }
                res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
                res.end(data);
            });
            return;
        }
    }
    else if (pathname === stylesPath) {
        fs.readFile('styles.css', (err, data) => {
            if (err) {
                res.writeHead(500, {'Content-Type': 'text/html; charset=utf-8'});
                res.end(generateHTML('Error', '<h1>Error: unable to load styles.css.</h1>'));
            }
            res.writeHead(200, {'Content-Type': 'text/css; charset=utf-8'});
            res.end(data);
        });
        return;
    }
    else if (pathname === clientValidationPath) {
        fs.readFile('clientValidation.js', (err, data) => {
            if (err) {
                res.writeHead(500, {'Content-Type': 'text/html; charset=utf-8'});
                res.end(generateHTML('Error', '<h1>Error: unable to load clientValidation.js.</h1>'));
            }
            res.writeHead(200, {'Content-Type': 'text/javascript; charset=utf-8'});
            res.end(data);
        });
        return;
    }
});

server.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}/`));