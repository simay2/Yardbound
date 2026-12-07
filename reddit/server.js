import {createServer,getServerPort,reddit,context} from '@devvit/web/server';

const server = createServer(async (req,res)=>{
  res.setHeader('Content-Type','application/json');
  if(req.method!=='POST'||req.url!=='/internal/menu/create'){
    res.writeHead(404);
    res.end('{}');
    return;
  }
  try {
    const post=await reddit.submitCustomPost({subredditName:context.subredditName,title:'Yarnbound · The daily cat dream',entry:'default'});
    res.end(JSON.stringify({navigateTo:post.url}));
  } catch {
    res.writeHead(500);
    res.end(JSON.stringify({showToast:'Could not create the game post. Please try again.'}));
  }
});
server.listen(getServerPort());
