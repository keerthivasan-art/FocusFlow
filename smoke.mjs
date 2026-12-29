import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {readFile} from 'node:fs/promises'
import {unzipSync,strFromU8} from 'fflate'
const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'})
try{
 const p=await browser.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(8000)
 await p.clock.install()
 await p.goto(process.env.TEST_URL||new URL('./FocusFlow-Phase6.html',import.meta.url).href)
 const click=name=>p.getByRole('button',{name,exact:true}).first().click()
 const download=async name=>{const event=p.waitForEvent('download');await click(name);return readFile(await (await event).path())}
 for(const [width,height] of [[1440,900],[1366,768],[720,780],[390,800],[1200,820]]){
  await p.setViewportSize({width,height})
  await p.waitForSelector(width>=720?'.hero':'.dial')
  assert.equal(await p.evaluate(()=>document.body.scrollWidth),width)
 }
 await click('Play music')
 await p.waitForFunction(()=>document.querySelector('audio').currentTime>0)
 await click('Pause music')
 await p.fill('[name=topic]','Review joins')
 await click('Add task')
 await click('Complete')
 await click('Reopen')
 await click('Settings')
 await p.fill('[name=subject]','DBMS')
 await p.fill('[name=cycle]','2')
 await p.check('[name=auto]')
 await click('Save settings')
 await click('Start focus')
 await p.clock.fastForward(5000)
 await click('Pause')
 await p.reload()
 await click('Resume')
 for(const [seconds,mode] of [[1501,'Short break'],[301,'Focus'],[1501,'Long break']]){
  await p.clock.fastForward(seconds*1000)
  await p.waitForFunction(m=>document.querySelector('.segment [aria-pressed=true]')?.textContent===m,mode)
 }
 await click('Pause')
 await click('Dashboard')
 assert.match(await p.innerText('dialog'),/DBMS · 50 min/)
 assert.equal((await download('CSV')).toString().split('DBMS').length,3)
 const sheet=strFromU8(unzipSync(await download('Excel'))['xl/worksheets/sheet1.xml'])
 assert.equal(sheet.split('DBMS').length,3)
 assert.equal((await download('Download monthly PDF')).subarray(0,4).toString(),'%PDF')
 await click('Close')
 await click('Settings')
 const backup=await download('Save backup')
 await p.fill('[name=subject]','Other')
 await click('Save settings')
 await click('Settings')
 p.once('dialog',d=>d.accept())
 await p.setInputFiles('input[accept=".json"]',{name:'backup.json',mimeType:'application/json',buffer:backup})
 await p.waitForSelector('text=Restored. Timer reset.')
 assert.equal(await p.inputValue('[name=subject]'),'DBMS')
 assert.deepEqual(errors,[])
 console.log('PASS layouts, audio, tasks, pause/reload, focus cycles, reports and restore')
}finally{await browser.close()}
