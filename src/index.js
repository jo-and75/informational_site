import http from 'node:http';
import fs from 'node:fs/promises';

const server = http.createServer(async (req,res)=> { 
    let data;
    if (req.url === '/'){
        res.writeHead(200,{'Content-Type': 'text/html'});
        data = await readFile('index');
    }else if(req.url === '/about'){ 
        res.writeHead(200,{'Content-Type': 'text/html'});
        data = await readFile('about');
    }else if(req.url === '/contact-me'){ 
        res.writeHead(200,{'Content-Type':'text/html'});
        data = await readFile('contact-me');
    }else{ 
        res.writeHead(200,{'Content-Type':'text/html'});
        data = await readFile('404');
    }
    res.end(data);
    
});

const readFile = async function(page){ 
    try{ 
        const data = await fs.readFile(`./src/${page}.html`, { encoding: 'utf8' });
        return data;
    }catch(err){
        console.log(err);
        console.log('Unable to retrieve page');
    }
}
server.listen(8080);
