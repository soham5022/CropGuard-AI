import test from 'node:test'
import assert from 'node:assert/strict'
import { analyze } from '../public/analysis/measure.mjs'
const image = () => ({width:7,height:7,data:Uint8ClampedArray.from(Array(49).fill([65,140,70,255]).flat())})
test('measures actual pixels and highlights a changed patch', () => {
 const a=image(), b=image()
 assert.equal(analyze(a,b).details.hits,0)
 a.data.set([165,105,25,255],4*24)
 const result=analyze(a,b)
 assert.ok(result.details.hits>0)
 assert.equal(result.heat.length,49)
})
test('rejects malformed dimensions',()=>assert.throws(()=>analyze({...image(),width:2},image())))
