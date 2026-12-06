import { useState, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, RoundedBox } from '@react-three/drei'
import './App.css'

// ---------- KİÇİK 3D HİSSƏLƏR ----------
const B = ({ p = [0, 0, 0], s = [1, 1, 1], c = '#fff', r = 0.05 }) => (
  <RoundedBox
    args={s}
    radius={Math.min(r, Math.min(...s) / 2.2)}
    smoothness={3}
    position={p}
    castShadow
    receiveShadow
  >
    <meshStandardMaterial color={c} roughness={0.75} />
  </RoundedBox>
)

const Ball = ({ p, r = 0.3, c, s = [1, 1, 1] }) => (
  <mesh position={p} scale={s} castShadow receiveShadow>
    <sphereGeometry args={[r, 24, 24]} />
    <meshStandardMaterial color={c} roughness={0.8} />
  </mesh>
)

const Cyl = ({ p, rt, rb = rt, h, c, rot = [0, 0, 0], s = [1, 1, 1], glow }) => (
  <mesh position={p} rotation={rot} scale={s} castShadow receiveShadow>
    <cylinderGeometry args={[rt, rb, h, 32]} />
    <meshStandardMaterial
      color={c}
      roughness={0.7}
      emissive={glow || '#000000'}
      emissiveIntensity={glow ? 0.7 : 0}
    />
  </mesh>
)

// ---------- MEBEL MODELLƏRİ (üz tərəfi +z, arxası -z) ----------
const BedModel = () => (
  <group>
    <B p={[0, 0.25, 0]} s={[2.2, 0.5, 3]} c="#f6e3cf" />
    <B p={[0, 0.62, 0.1]} s={[2, 0.3, 2.7]} c="#ff9fbf" r={0.1} />
    <B p={[0, 0.8, 0.6]} s={[2.05, 0.1, 1.6]} c="#ff6f9f" />
    <B p={[-0.5, 0.88, -0.95]} s={[0.8, 0.22, 0.5]} c="#fff0f6" r={0.1} />
    <B p={[0.5, 0.88, -0.95]} s={[0.8, 0.22, 0.5]} c="#fff0f6" r={0.1} />
    <B p={[0, 0.9, -1.45]} s={[2.2, 1.4, 0.14]} c="#f6e3cf" />
  </group>
)

const SofaModel = () => (
  <group>
    <B p={[0, 0.25, 0]} s={[2, 0.5, 0.9]} c="#f6e3cf" r={0.1} />
    <B p={[0, 0.75, -0.35]} s={[2, 0.7, 0.25]} c="#f6e3cf" r={0.1} />
    <B p={[-0.92, 0.55, 0.05]} s={[0.18, 0.5, 0.8]} c="#e8567f" r={0.08} />
    <B p={[0.92, 0.55, 0.05]} s={[0.18, 0.5, 0.8]} c="#e8567f" r={0.08} />
    <B p={[0, 0.58, 0.08]} s={[1.6, 0.18, 0.6]} c="#ff9fbf" r={0.08} />
  </group>
)

const DeskModel = () => (
  <group>
    <B p={[0, 0.9, 0]} s={[1.8, 0.1, 0.9]} c="#f6e3cf" />
    <B p={[-0.8, 0.43, -0.35]} s={[0.1, 0.86, 0.1]} c="#e8567f" />
    <B p={[-0.8, 0.43, 0.35]} s={[0.1, 0.86, 0.1]} c="#e8567f" />
    <B p={[0.8, 0.43, -0.35]} s={[0.1, 0.86, 0.1]} c="#e8567f" />
    <B p={[0.8, 0.43, 0.35]} s={[0.1, 0.86, 0.1]} c="#e8567f" />
    <B p={[0.5, 0.6, 0]} s={[0.6, 0.5, 0.8]} c="#ffd0e0" />
  </group>
)

const WardrobeModel = () => (
  <group>
    <B p={[0, 1.2, 0]} s={[1.6, 2.4, 0.8]} c="#f6e3cf" />
    <B p={[-0.4, 1.2, 0.41]} s={[0.72, 2.2, 0.03]} c="#fbeede" />
    <B p={[0.4, 1.2, 0.41]} s={[0.72, 2.2, 0.03]} c="#fbeede" />
    <B p={[-0.08, 1.2, 0.45]} s={[0.05, 0.3, 0.05]} c="#e8567f" />
    <B p={[0.08, 1.2, 0.45]} s={[0.05, 0.3, 0.05]} c="#e8567f" />
  </group>
)

const PlantModel = () => (
  <group>
    <Cyl p={[0, 0.225, 0]} rt={0.3} rb={0.22} h={0.45} c="#ff9fbf" />
    <Ball p={[0, 0.8, 0]} r={0.4} c="#7bc86c" />
    <Ball p={[0.22, 1.12, 0.1]} r={0.28} c="#8ed67e" />
    <Ball p={[-0.2, 1.0, -0.1]} r={0.3} c="#6bb85e" />
  </group>
)

const FlowerModel = () => (
  <group>
    <Cyl p={[0, 0.25, 0]} rt={0.14} rb={0.1} h={0.5} c="#bce8f5" />
    <Cyl p={[-0.1, 0.65, 0]} rt={0.015} h={0.7} c="#6fbf6a" />
    <Cyl p={[0.1, 0.65, 0]} rt={0.015} h={0.7} c="#6fbf6a" />
    <Cyl p={[0, 0.75, 0.03]} rt={0.015} h={0.7} c="#6fbf6a" />
    <Ball p={[-0.1, 1.0, 0]} r={0.13} c="#ff6f9f" />
    <Ball p={[0.1, 1.0, 0]} r={0.13} c="#ff9fbf" />
    <Ball p={[0, 1.1, 0.03]} r={0.14} c="#ffd0e0" />
  </group>
)

const LampModel = () => (
  <group>
    <Cyl p={[0, 0.04, 0]} rt={0.25} rb={0.28} h={0.08} c="#e8567f" />
    <Cyl p={[0, 0.85, 0]} rt={0.04} h={1.6} c="#f6e3cf" />
    <Cyl p={[0, 1.75, 0]} rt={0.2} rb={0.36} h={0.4} c="#fff0a8" glow="#ffe58a" />
    <pointLight position={[0, 1.7, 0]} intensity={2} distance={5} color="#ffe9a0" />
  </group>
)

const TeddyModel = () => (
  <group>
    <Ball p={[0, 0.42, 0]} r={0.36} c="#d98c4f" />
    <Ball p={[0, 0.98, 0]} r={0.28} c="#d98c4f" />
    <Ball p={[-0.2, 1.22, 0]} r={0.1} c="#d98c4f" />
    <Ball p={[0.2, 1.22, 0]} r={0.1} c="#d98c4f" />
    <Ball p={[-0.36, 0.5, 0.1]} r={0.13} c="#d98c4f" />
    <Ball p={[0.36, 0.5, 0.1]} r={0.13} c="#d98c4f" />
    <Ball p={[-0.2, 0.1, 0.2]} r={0.15} c="#d98c4f" />
    <Ball p={[0.2, 0.1, 0.2]} r={0.15} c="#d98c4f" />
    <Ball p={[0, 0.92, 0.22]} r={0.12} c="#f3c99a" />
    <Ball p={[0, 0.96, 0.33]} r={0.04} c="#5a3a2a" />
    <Ball p={[-0.1, 1.05, 0.25]} r={0.03} c="#3a2a22" />
    <Ball p={[0.1, 1.05, 0.25]} r={0.03} c="#3a2a22" />
  </group>
)

const RugModel = () => (
  <group>
    <Cyl p={[0, 0.02, 0]} rt={1.2} h={0.04} c="#f4a6c4" />
    <Cyl p={[0, 0.03, 0]} rt={0.85} h={0.04} c="#ffdce9" />
    <Cyl p={[0, 0.04, 0]} rt={0.45} h={0.04} c="#f4a6c4" />
  </group>
)

const MirrorModel = () => (
  <group>
    <Cyl p={[0, 0, 0]} rt={0.55} h={0.08} c="#f08fb5" rot={[Math.PI / 2, 0, 0]} s={[0.75, 1, 1]} />
    <mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]} scale={[0.75, 1, 1]}>
      <cylinderGeometry args={[0.46, 0.46, 0.08, 32]} />
      <meshStandardMaterial color="#cdeefa" metalness={0.4} roughness={0.15} />
    </mesh>
  </group>
)

const FrameModel = () => (
  <group>
    <B s={[0.9, 1.1, 0.06]} c="#f08fb5" />
    <B p={[0, 0, 0.02]} s={[0.7, 0.9, 0.05]} c="#fff4f8" />
    <Ball p={[0, 0, 0.05]} r={0.17} c="#e48fb4" s={[1, 1, 0.3]} />
  </group>
)


const furniture = [
  { id: 1, name: 'Pink Bed', emoji: '🛏️', price: 100, category: 'Furniture', surface: 'floor', size: [2.2, 3], Model: BedModel },
  { id: 2, name: 'Cute Sofa', emoji: '🛋️', price: 80, category: 'Furniture', surface: 'floor', size: [2, 0.9], Model: SofaModel },
  { id: 3, name: 'Desk', emoji: '🪑', price: 60, category: 'Furniture', surface: 'floor', size: [1.8, 0.9], Model: DeskModel },
  { id: 4, name: 'Wardrobe', emoji: '🚪', price: 90, category: 'Furniture', surface: 'floor', size: [1.6, 0.8], Model: WardrobeModel },
  { id: 5, name: 'Plant', emoji: '🪴', price: 30, category: 'Decor', surface: 'floor', size: [0.8, 0.8], Model: PlantModel },
  { id: 6, name: 'Flower', emoji: '🌷', price: 20, category: 'Decor', surface: 'floor', size: [0.4, 0.4], Model: FlowerModel },
  { id: 7, name: 'Lamp', emoji: '🪔', price: 40, category: 'Decor', surface: 'floor', size: [0.7, 0.7], Model: LampModel },
  { id: 8, name: 'Teddy Bear', emoji: '🧸', price: 50, category: 'Decor', surface: 'floor', size: [0.8, 0.8], Model: TeddyModel },
  { id: 9, name: 'Rug', emoji: '🧶', price: 35, category: 'Decor', surface: 'floor', size: [2.4, 2.4], Model: RugModel },
  { id: 10, name: 'Mirror', emoji: '🪞', price: 45, category: 'Decor', surface: 'wall', size: [0.8, 1.1], Model: MirrorModel },
  { id: 11, name: 'Frame', emoji: '🖼️', price: 15, category: 'Decor', surface: 'wall', size: [0.9, 1.1], Model: FrameModel },
]

const byId = Object.fromEntries(furniture.map((f) => [f.id, f]))

const wallColors = ['#f8dce8', '#e8dafa', '#d9edfa', '#fff0cf', '#f4e5df']
const floorColors = ['#f5e5d5', '#eadcf5', '#e4e9d8', '#f7dce2', '#ffffff']

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
const snap = (v, step) => Math.round(v / step) * step

function Room({ wallColor, floorColor, onFloorMove, onWallMove }) {
  return (
    <group>
      {/* DÖŞƏMƏ */}
      <mesh position={[0, -0.15, 0]} receiveShadow onPointerMove={onFloorMove}>
        <boxGeometry args={[8.4, 0.3, 8.4]} />
        <meshStandardMaterial color={floorColor} roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.4, 0]} receiveShadow>
        <boxGeometry args={[8.5, 0.2, 8.5]} />
        <meshStandardMaterial color="#e8b4cd" />
      </mesh>

      {/* ARXA DİVAR */}
      <mesh position={[0, 2, -4.1]} receiveShadow onPointerMove={onWallMove('back')}>
        <boxGeometry args={[8.4, 4, 0.2]} />
        <meshStandardMaterial color={wallColor} roughness={0.95} />
      </mesh>

      {/* SOL DİVAR */}
      <mesh position={[-4.1, 2, 0]} receiveShadow onPointerMove={onWallMove('left')}>
        <boxGeometry args={[0.2, 4, 8.4]} />
        <meshStandardMaterial color={wallColor} roughness={0.95} />
      </mesh>

      {/* PLİNTUSLAR */}
      <B p={[0, 0.12, -3.97]} s={[8, 0.24, 0.06]} c="#fff4f8" r={0.02} />
      <B p={[-3.97, 0.12, 0]} s={[0.06, 0.24, 8]} c="#fff4f8" r={0.02} />

      {/* PƏNCƏRƏ (arxa divarda) */}
      <group position={[-1.4, 2.3, -3.95]}>
        <B s={[1.8, 1.6, 0.1]} c="#f08fb5" />
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[1.5, 1.3, 0.02]} />
          <meshStandardMaterial color="#bce8f5" emissive="#bce8f5" emissiveIntensity={0.5} />
        </mesh>
        <B p={[0, 0, 0.08]} s={[0.06, 1.3, 0.04]} c="#fff8fb" r={0.01} />
        <B p={[0, 0, 0.08]} s={[1.5, 0.06, 0.04]} c="#fff8fb" r={0.01} />
        <B p={[-1.0, -0.1, 0.12]} s={[0.35, 1.7, 0.12]} c="#ff9fbf" />
        <B p={[1.0, -0.1, 0.12]} s={[0.35, 1.7, 0.12]} c="#ff9fbf" />
      </group>

      <gridHelper args={[8, 8, '#d6b8c9', '#e5cfdb']} position={[0, 0.01, 0]} />
    </group>
  )
}

// ---------- OTAĞA QOYULMUŞ ƏŞYA ----------
function Placed({ item, selected, onDown }) {
  const def = byId[item.id]
  const Model = def.Model
  const isWall = def.surface === 'wall'

  const position = isWall
    ? item.wall === 'back'
      ? [item.u, item.h, -3.94]
      : [-3.94, item.h, item.u]
    : [item.x, 0, item.z]

  const rotY = isWall
    ? item.wall === 'back'
      ? 0
      : Math.PI / 2
    : (item.rot * Math.PI) / 2

  const radius = Math.max(...def.size) / 2 + 0.15

  return (
    <group
      position={position}
      rotation={[0, rotY, 0]}
      onPointerDown={(e) => {
        e.stopPropagation()
        onDown(item.uid)
      }}
    >
      <Model />

      {selected &&
        (isWall ? (
          <mesh position={[0, 0, 0.08]}>
            <ringGeometry args={[0.75, 0.82, 40]} />
            <meshBasicMaterial color="#d77da7" />
          </mesh>
        ) : (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
            <ringGeometry args={[radius, radius + 0.07, 48]} />
            <meshBasicMaterial color="#d77da7" />
          </mesh>
        ))}
    </group>
  )
}

function App() {
  const [coins, setCoins] = useState(500)
  const [placedItems, setPlacedItems] = useState([])
  const [wallColor, setWallColor] = useState(wallColors[0])
  const [floorColor, setFloorColor] = useState(floorColors[0])
  const [activeTab, setActiveTab] = useState('Furniture')
  const [selectedItem, setSelectedItem] = useState(null)
  const [dragging, setDragging] = useState(null)
  const controlsRef = useRef(null)

  // Sürüşdürmə bitəndə kamera idarəsini geri qaytar
  useEffect(() => {
    const stop = () => {
      setDragging(null)
      if (controlsRef.current) controlsRef.current.enabled = true
    }
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
    return () => {
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
    }
  }, [])

  const updateItem = (uid, patch) =>
    setPlacedItems((prev) =>
      prev.map((item) => (item.uid === uid ? { ...item, ...patch } : item))
    )

  // ADD FURNITURE
  const addFurniture = (def) => {
    if (coins < def.price) {
      alert('Not enough coins! 💰')
      return
    }

    const uid = Date.now() + Math.random()
    const newItem =
      def.surface === 'wall'
        ? { uid, id: def.id, wall: 'back', u: 2, h: 2.4 }
        : { uid, id: def.id, x: 0, z: 0, rot: 0 }

    setPlacedItems((prev) => [...prev, newItem])
    setCoins((prev) => prev - def.price)
    setSelectedItem(uid)
  }

  // REMOVE / ROTATE
  const removeFurniture = (uid) => {
    setPlacedItems((prev) => prev.filter((item) => item.uid !== uid))
    setSelectedItem(null)
  }

  const rotateFurniture = (uid) => {
    const item = placedItems.find((i) => i.uid === uid)
    if (!item) return
    updateItem(uid, { rot: ((item.rot || 0) + 1) % 4 })
  }

  // SÜRÜŞDÜRMƏ
  const startDrag = (uid) => {
    if (controlsRef.current) controlsRef.current.enabled = false
    setSelectedItem(uid)
    setDragging(uid)
  }

  const draggedItem = placedItems.find((i) => i.uid === dragging)

  const handleFloorMove = (e) => {
    if (!draggedItem) return
    const def = byId[draggedItem.id]
    if (def.surface !== 'floor') return

    const [w, d] = def.size
    const swap = draggedItem.rot % 2 === 1
    const hx = (swap ? d : w) / 2
    const hz = (swap ? w : d) / 2

    updateItem(draggedItem.uid, {
      x: clamp(snap(e.point.x, 0.5), -4 + hx, 4 - hx),
      z: clamp(snap(e.point.z, 0.5), -4 + hz, 4 - hz),
    })
  }

  const handleWallMove = (wall) => (e) => {
    if (!draggedItem) return
    const def = byId[draggedItem.id]
    if (def.surface !== 'wall') return

    const raw = wall === 'back' ? e.point.x : e.point.z

    updateItem(draggedItem.uid, {
      wall,
      u: clamp(snap(raw, 0.25), -3.2, 3.2),
      h: clamp(snap(e.point.y, 0.25), 1.2, 3.2),
    })
  }

  // SAVE ROOM
  const saveRoom = () => {
    const roomData = { placedItems, wallColor, floorColor, coins }
    localStorage.setItem('dreamRoom3d', JSON.stringify(roomData))
    alert('Your dream room has been saved! 💗')
  }

  // LOAD ROOM
  const loadRoom = () => {
    try {
      const savedRoom = localStorage.getItem('dreamRoom3d')

      if (!savedRoom) {
        alert('No saved room found! 🌸')
        return
      }

      const roomData = JSON.parse(savedRoom)

      setPlacedItems(roomData.placedItems || [])
      setWallColor(roomData.wallColor || wallColors[0])
      setFloorColor(roomData.floorColor || floorColors[0])
      setCoins(roomData.coins ?? 500)
      setSelectedItem(null)
    } catch {
      alert('Could not load the saved room!')
    }
  }

  // RESET ROOM
  const resetRoom = () => {
    setPlacedItems([])
    setWallColor(wallColors[0])
    setFloorColor(floorColors[0])
    setCoins(500)
    setSelectedItem(null)
  }

  const filteredFurniture = furniture.filter(
    (item) => item.category === activeTab
  )

  const selectedData = placedItems.find((i) => i.uid === selectedItem)
  const selectedIsFloor =
    selectedData && byId[selectedData.id].surface === 'floor'

  return (
    <div className="game-container">

      {/* HEADER */}
      <header className="topbar">
        <div className="logo">
          <span>🌸</span> Dream Room
        </div>

        <div className="top-actions">
          <div className="coin-box">🪙 {coins}</div>

          <button className="save-btn" onClick={saveRoom}>
            💾 Save
          </button>

          <button className="load-btn" onClick={loadRoom}>
            📂 Load
          </button>

          <button className="reset-btn" onClick={resetRoom}>
            ↻ Reset
          </button>
        </div>
      </header>

      {/* MAIN */}
      <main className="main-content">

        {/* ROOM SECTION */}
        <section className="room-section">

          <div className="room-heading">
            <div>
              <h1>My Dream Bedroom ✨</h1>
              <p>Make your little world beautiful!</p>
            </div>

            <span className="level">⭐ Level 1</span>
          </div>

          {/* 3D ROOM */}
          <div className="room">
            <Canvas
              shadows
              camera={{ position: [12, 10.5, 12], fov: 35 }}
              onPointerMissed={() => setSelectedItem(null)}
            >
              <ambientLight intensity={0.9} />
              <directionalLight
                position={[6, 12, 8]}
                intensity={1.6}
                castShadow
                shadow-mapSize={[2048, 2048]}
                shadow-camera-left={-8}
                shadow-camera-right={8}
                shadow-camera-top={8}
                shadow-camera-bottom={-8}
              />

              <Room
                wallColor={wallColor}
                floorColor={floorColor}
                onFloorMove={handleFloorMove}
                onWallMove={handleWallMove}
              />

              {placedItems.map((item) => (
                <Placed
                  key={item.uid}
                  item={item}
                  selected={selectedItem === item.uid}
                  onDown={startDrag}
                />
              ))}

              <OrbitControls
                ref={controlsRef}
                target={[0, 1.5, 0]}
                enablePan={false}
                minDistance={14}
                maxDistance={26}
                minPolarAngle={0.6}
                maxPolarAngle={1.35}
                minAzimuthAngle={0.15}
                maxAzimuthAngle={Math.PI / 2 - 0.15}
              />
            </Canvas>
          </div>

          {/* SELECTED ITEM CONTROLS */}
          {selectedData && (
            <div className="selected-panel">
              <span>Selected: {byId[selectedData.id].name} 💗</span>

              {selectedIsFloor && (
                <button onClick={() => rotateFurniture(selectedItem)}>
                  🔄 Rotate
                </button>
              )}

              <button onClick={() => removeFurniture(selectedItem)}>
                🗑️ Remove
              </button>

              <button onClick={() => setSelectedItem(null)}>
                ✕ Close
              </button>
            </div>
          )}

          <p className="room-tip">
            💡 Drag furniture to move it. Drag empty space to rotate the room. Scroll to zoom.
          </p>

        </section>

        {/* SHOP */}
        <aside className="shop-section">

          <h2>🛍️ Furniture Shop</h2>

          <p className="shop-description">
            Choose something cute for your room!
          </p>

          {/* TABS */}
          <div className="tabs">
            <button
              className={activeTab === 'Furniture' ? 'active' : ''}
              onClick={() => setActiveTab('Furniture')}
            >
              🛏️ Furniture
            </button>

            <button
              className={activeTab === 'Decor' ? 'active' : ''}
              onClick={() => setActiveTab('Decor')}
            >
              🌷 Decor
            </button>
          </div>

          {/* FURNITURE CARDS */}
          <div className="furniture-grid">
            {filteredFurniture.map((item) => (
              <div className="furniture-card" key={item.id}>
                <div className="furniture-emoji">
                  <span className="item-emoji">{item.emoji}</span>
                </div>

                <h3>{item.name}</h3>

                <p>🪙 {item.price}</p>

                <button onClick={() => addFurniture(item)}>
                  + Add
                </button>
              </div>
            ))}
          </div>

          {/* WALL COLORS */}
          <div className="color-section">
            <h3>🎨 Wall Colors</h3>

            <div className="color-options">
              {wallColors.map((color) => (
                <button
                  key={color}
                  className={wallColor === color ? 'color-active' : ''}
                  style={{ backgroundColor: color }}
                  onClick={() => setWallColor(color)}
                  aria-label="Change wall color"
                />
              ))}
            </div>

            {/* FLOOR COLORS */}
            <h3>🪵 Floor Colors</h3>

            <div className="color-options">
              {floorColors.map((color) => (
                <button
                  key={color}
                  className={floorColor === color ? 'color-active' : ''}
                  style={{ backgroundColor: color }}
                  onClick={() => setFloorColor(color)}
                  aria-label="Change floor color"
                />
              ))}
            </div>
          </div>

        </aside>
      </main>

      <footer>
        Made with 💗 for your dream home
      </footer>

    </div>
  )
}

export default App