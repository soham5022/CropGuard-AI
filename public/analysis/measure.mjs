export function analyze({data,width,height}, second, sensitivity = 25) {
  if (width < 3 || height < 3 || data.length !== width*height*4) throw Error('Image too small or invalid.')
  if (second && (width !== second.width || height !== second.height)) throw Error('Use aligned scenes with matching dimensions.')
  const total = width * height
  const gray = new Float32Array(total)
  const heat = new Uint8Array(total)
  let sum = 0, square = 0, hits = 0, area = 0, focus = 0, noise = 0
  for (let p=0;p<total;p++) {
    const i=p*4
    const y=gray[p]=0.299*data[i]+0.587*data[i+1]+0.114*data[i+2]
    sum+=y; square+=y*y
  }
  const mean=sum/total, sigma=Math.sqrt(Math.max(0,square/total-mean**2))
  for (let p=0;p<total;p++) {
    const i=p*4, x=p%width, y=Math.floor(p/width)
    if (data[i+3]<128) continue
    const r=data[i],g=data[i+1],b=data[i+2]
    const l=gray[p]
    const internal=x>0 && y>0 && x<width-1 && y<height-1
    const edge=internal ? Math.abs(l-(gray[p-1]+gray[p+1]+gray[p-width]+gray[p+width])/4) : 0
    noise+=edge; focus+=edge*edge
    const green=g>r*1.05 && g>b*1.12; const yellow=r>=g && g>b*1.24 && r>b+15 && g>35; if (!green && !yellow) continue; area++; const flag=yellow && r-b>sensitivity
    if (flag) { heat[p]=1; hits++ }
  }
  if (!area) throw Error('No usable pixels in the selected range. Try another photo.')
  const percent=+(100*hits/area).toFixed(2)
  const metrics = { 'Discoloured area': percent+'%', 'Highlighted pixels':hits.toLocaleString(), 'Pixels evaluated':area.toLocaleString(), 'Preview dimensions':width+' × '+height }
  return { metrics, heat, details:{ method:'Colour ratios on vegetation-like pixels', width,height,meanLuminance:+mean.toFixed(2), standardDeviation:+sigma.toFixed(2), averageEdge:+(noise/total).toFixed(2), edgeEnergy:+(focus/total).toFixed(2), sensitivity, hits, area, percent } }
}
