import fs from 'node:fs'
const read=p=>fs.readFileSync('dist/'+p,'utf8')
const html=read('index.html').replace(/<script[^>]*src="\.\/([^"]+)"[^>]*><\/script>/,(_,p)=>{
const js=read(p).replace(/new URL\((["'])([^"']+\.mp3)\1,import.meta.url\).href/g,()=>JSON.stringify('data:audio/mpeg;base64,'+fs.readFileSync('study.mp3').toString('base64')))
return '<script type="module">'+js+'</script>'
}).replace(/<link[^>]*href="\.\/([^"]+)"[^>]*>/,(_,p)=>'<style>'+read(p)+'</style>')
if(!html.includes('data:audio/mpeg;base64,'))throw Error('Offline audio missing')
fs.writeFileSync('FocusFlow-Phase6.html',html)
fs.mkdirSync('docs',{recursive:true})
fs.cpSync('dist','docs',{recursive:true})
fs.writeFileSync('docs/.nojekyll','')
