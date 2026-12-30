// Images are decoded locally. The thumbnail keeps the original aspect ratio.
async function draw(file, example, alternate = false) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d',{ willReadFrequently:true })
  if (example) {
    canvas.width = 400; canvas.height = 240
    ctx.fillStyle = '#48874d'; ctx.fillRect(0, 0, 400, 240)
    ctx.fillStyle = '#ab7232'; ctx.beginPath()
    ctx.ellipse(alternate ? 250 : 160, 136, 80, 33, -0.45, 0, Math.PI*2); ctx.fill()
  } else {
    if (!file) throw Error('Choose an image first.')
    if (typeof file === 'string' && file.startsWith('data:image/')) file = await (await fetch(file)).blob()
    if (!(file instanceof Blob) || file.size > 25*1024*1024) throw Error('Select a JPG, PNG or WebP under 25 MB.')
    const image = await createImageBitmap(file)
    const scale = Math.min(1, 720/Math.max(image.width,image.height))
    canvas.width = Math.max(1, Math.round(image.width*scale))
    canvas.height = Math.max(1, Math.round(image.height*scale))
    ctx.drawImage(image,0,0,canvas.width,canvas.height)
    image.close()
  }
  return ctx.getImageData(0,0,canvas.width,canvas.height)
}
import { analyze } from './measure.mjs'
const $ = (selector) => document.querySelector(selector)
let report, supplied, revision = 0
function clear() {
  revision++
  report = null
  $('#download').disabled = true
  $('#out').replaceChildren()
  $('details').hidden = $('canvas').hidden = true
  $('#status').textContent = $('#error').textContent = ''
}
function display(result, source) {
  report = { source, ...result }
  $('#status').textContent = source
  for (const [key,v] of Object.entries(result.metrics)) {
    const box = document.createElement('div')
    const value = document.createElement('strong')
    value.textContent = v
    box.append(key, value)
    $('#out').append(box)
  }
  $('details').hidden = false
  $('pre').textContent = JSON.stringify(result.details, null, 2)
  $('#download').disabled = false
}
async function run(example = false) {
  clear()
  const nonce = revision
  try {
    const source = example ? 'Example input' : 'Your input'
    const file=supplied || $('#file').files[0]
    const image=await draw(file,example)
    const second=null
    const {heat,...result}=analyze(image,second,Number($('#threshold').value))
    
    if(nonce!==revision) return
    const canvas=$('canvas')
    canvas.width=image.width; canvas.height=image.height; canvas.hidden=false
    const ctx=canvas.getContext('2d')
    const original=new ImageData(new Uint8ClampedArray(image.data),image.width,image.height)
    for(let p=0;p<heat.length;p++) if(heat[p]) image.data.set([255,68,99,255],4*p)
    ctx.putImageData(image,0,0)
    canvas.title='Hold to view the input'
    canvas.onpointerdown=()=>ctx.putImageData(original,0,0)
    canvas.onpointerleave=canvas.onpointerup=()=>ctx.putImageData(image,0,0)
    result.details.overlay='Pink pixels meet the threshold. Press the preview to see the original.'
    if (nonce === revision) display(result, source)
  } catch (err) { if (nonce === revision) $('#error').textContent = err.message }
}
$('#run').onclick = () => run()
$('#example').onclick = () => run(true)
$('#download').onclick = () => {
  if (!report) return
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}))
  link.download = 'analysis.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href),1500)
}
$('section').oninput = e => {
  if(e.target.type === 'file') supplied = null
  $('output').textContent=$('#threshold').value
  clear()
}
window.addEventListener('message', event => {
  if (event.origin !== location.origin || event.source !== parent || event.data?.type !== 'input') return
  supplied = event.data.file
  if (supplied) run()
})
parent.postMessage({ type:'ready' }, location.origin)
