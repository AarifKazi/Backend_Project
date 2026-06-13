import http from 'http'
import dotenv from 'dotenv'

dotenv.config()

const server = http.createServer((req,res)=>{
    if(req.url === '/'){
        res.writeHead(200,{"Content-Type":"text/html"})
        res.end('welcome to http server')
    }
    else if(req.url === '/about'){
        res.writeHead(200,{"Content-Type":"text/html"})
        res.end('welcome to http server about page')
    }
    else if(req.url === '/service'){
        res.writeHead(200,{"Content-Type":"text/html"})
        res.end('welcome to http server service page')
    }
    else{
        res.writeHead(200,{"Content-Type":"text/html"})
        res.end('Welcome')
    }
})

const port = process.env.PORT

server.listen(port,()=>{
    console.log(`Welcome to server http://localhost:${port}`);
    
})