import * as THREE from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js"
import { mkdir, writeFile } from "node:fs/promises"
import { dirname, resolve } from "node:path"

const outputPath = resolve(process.cwd(), "public/models/rose-city-crate.glb")

if (!globalThis.FileReader) {
  globalThis.FileReader = class FileReader {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((result) => {
        this.result = result
        this.onloadend?.()
      })
    }
  }
}

const wood = new THREE.MeshStandardMaterial({
  color: 0x8b5e3c,
  roughness: 0.78,
  metalness: 0.04,
})
const woodEdge = new THREE.MeshStandardMaterial({
  color: 0xb57a4e,
  roughness: 0.68,
  metalness: 0.04,
})
const copper = new THREE.MeshStandardMaterial({
  color: 0xe28b52,
  roughness: 0.36,
  metalness: 0.55,
})
const seal = new THREE.MeshStandardMaterial({
  color: 0xf4dfc7,
  roughness: 0.62,
  metalness: 0.08,
})
const ink = new THREE.MeshStandardMaterial({
  color: 0x1f3141,
  roughness: 0.5,
  metalness: 0.12,
})

const root = new THREE.Group()
root.name = "RoseCityLogisticsCrate"
root.rotation.y = Math.PI * 0.08

const pallet = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.22, 2.5), woodEdge)
pallet.name = "palletBase"
pallet.position.y = -0.92
root.add(pallet)

for (let index = -1; index <= 1; index += 1) {
  const slat = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.09, 0.46), wood)
  slat.name = `palletSlat${index + 2}`
  slat.position.set(0, -0.77, index * 0.72)
  root.add(slat)
}

const shell = new THREE.Mesh(new RoundedBoxGeometry(2.86, 1.9, 2.08, 4, 0.12), wood)
shell.name = "crateShell"
shell.position.y = 0.35
root.add(shell)

const lid = new THREE.Mesh(new RoundedBoxGeometry(2.94, 0.18, 2.16, 4, 0.05), woodEdge)
lid.name = "crateLid"
lid.position.y = 1.34
root.add(lid)

for (const x of [-1.08, 1.08]) {
  const strap = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.05, 2.18), copper)
  strap.name = x < 0 ? "crateStrapLeft" : "crateStrapRight"
  strap.position.set(x, 0.35, 0)
  root.add(strap)
}

const label = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.56, 0.035, 3, 0.04), seal)
label.name = "crateDestinationLabel"
label.position.set(0, 0.35, 1.055)
root.add(label)

const labelBar = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.055, 0.044), ink)
labelBar.name = "crateLabelBar"
labelBar.position.set(0, 0.48, 1.083)
root.add(labelBar)

for (let index = 0; index < 3; index += 1) {
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 0.044), ink)
  bar.name = `crateLabelMark${index + 1}`
  bar.position.set(-0.25 + index * 0.25, 0.26, 1.083)
  root.add(bar)
}

const sealCap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 20), copper)
sealCap.name = "crateSeal"
sealCap.rotation.x = Math.PI / 2
sealCap.position.set(0, 1.39, 1.04)
root.add(sealCap)

root.traverse((object) => {
  if (object.isMesh) {
    object.castShadow = false
    object.receiveShadow = false
  }
})

const exporter = new GLTFExporter()
const glb = await exporter.parseAsync(root, {
  binary: true,
  onlyVisible: true,
  trs: true,
})

await mkdir(dirname(outputPath), { recursive: true })
await writeFile(outputPath, Buffer.from(glb))
console.log(`Wrote ${outputPath} (${Buffer.byteLength(glb)} bytes)`)
