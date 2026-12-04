const http = require('http');
const products = require('./products');

const server = http.createServer((req,res) =>{
    const data = products.map(p =>
        `<tr>
            <td>${p.No}</td>
            <td>${p.title}</td>
            <td>${p.price}</td>
        </tr>
        `
    ).join('');

    const html = `
        <html>
            <head>
                <title>Products</title>
            </head>
            <body>
                <h1>Product Details</h1>
                <table>
                    <thead>
                         <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data}
                    </tbody>
                </table>
            </body>
        </html>

    `;

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
})

server.listen(9000, ()=>{
    console.log("Server started");
    
});