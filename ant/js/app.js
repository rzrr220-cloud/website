// ===================== CAMPUS DATA =====================
const buildings = [
    {
        id: 'gate',
        name: 'Secondary Gate',
        x: 495,
        y: 50,
        width: 80,
        height: 60,
        color: '#f59e0b',
        emoji: '⛩️',
    },
    {
        id: 'b1',
        name: 'building B',
        x: 315,
        y: 150,
        width: 130,
        height: 100,
        color: '#2563eb', // Matches D
        emoji: '🏢',
    },
    // Clinic (يمين B)
    {
        id: 'clinic',
        name: 'Clinic',
        x: 415,
        y: 150,
        width: 80,
        height: 100,
        color: '#22c55e',
        emoji: '🏥',
    },
    // المدرج (بين B و F)
    {
        id: 'amphitheater',
        name: 'Amphitheater',
        x: 260,
        y: 260,
        width: 110,
        height: 60,
        color: '#8d6e63',
        emoji: '🏛️',
    },
    {
        id: 'b2',
        name: 'building D',
        x: 620,
        y: 150,
        width: 130,
        height: 100,
        color: '#2563eb',
        emoji: '🏢',
    },
    // الصف السفلي
    {
        id: 'b3',
        name: 'building F',
        x: 355,
        y: 330,
        width: 130,
        height: 100,
        color: '#2563eb', // Matches D
        emoji: '🏢',
    },
    {
        id: 'west-gate',
        name: 'Main Gate',
        x: 150,
        y: 260,
        width: 80,
        height: 60,
        color: '#f59e0b',
        emoji: '⛩️',
    },
    {
        id: 'arena',
        name: 'Arena',
        x: 220,
        y: 330,
        width: 60,
        height: 120,
        color: '#ef4444',
        emoji: '🏟️',
    },
    {
        id: 'b4',
        name: 'building A',
        x: 615,
        y: 330,
        width: 130,
        height: 100,
        color: '#2563eb', // Matches D
        emoji: '🏢',
        rotation: Math.PI / 2, // Rotate 90 degrees Right (CW)
    },
    // كافتيريا
    {
        id: 'cafeteria',
        name: 'Cafeteria',
        x: 360,
        y: 430,
        width: 120,
        height: 80,
        color: '#22c55e',
        emoji: '🍽️',
    },
    // المبنى الأوسط من تحت
    {
        id: 'b5',
        name: 'building C',
        x: 455,
        y: 560,
        width: 100,
        height: 130,
        color: '#2563eb', // Matches D
        emoji: '🏢',
        rotation: Math.PI, // Flip 180 degrees to put "bottom" at top
    },
    {
        id: 'library',
        name: 'Library',
        x: 620,
        y: 480,
        width: 130,
        height: 100,
        color: '#2563eb', // Matches D
        emoji: '📚',
    }
];

const points = [
    // 🏛️ CENTRAL SPINE (Main Street at X=535)
    { id: 's_gate', name: 'Gate Road', x: 535, y: 120, type: 'intersection' },
    { id: 's_node1', name: 'Spine Node 1', x: 535, y: 185, type: 'intersection' },
    { id: 's_int1', name: 'Intersection 1 (Top)', x: 535, y: 250, type: 'intersection' },
    { id: 's_int_d', name: 'Spine - Bldg D', x: 535, y: 315, type: 'intersection' },
    { id: 's_int2', name: 'Intersection 2 (Mid)', x: 535, y: 380, type: 'intersection' },
    { id: 'con_a', name: 'A Connector', x: 535, y: 445, type: 'intersection' },
    { id: 's_int3', name: 'Intersection 3 (Lower)', x: 535, y: 510, type: 'intersection' },
    { id: 'con_lib', name: 'Library Connector', x: 535, y: 575, type: 'intersection' },

    // 🛣️ HUB & CONNECTORS
    { id: 'hub_west', name: 'West Hub', x: 300, y: 380, type: 'intersection' },
    { id: 'hub_arena', name: 'Arena Hub', x: 300, y: 450, type: 'intersection' },
    { id: 'con_f', name: 'F Connector', x: 410, y: 380, type: 'intersection' },

    // 🚪 BUILDING ENTRANCES
    { id: 'ent_gate', name: 'Gate Entry', x: 535, y: 120, type: 'entrance' },
    { id: 'ent_clinic', name: 'Clinic Entry', x: 455, y: 250, type: 'building' },
    { id: 'ent_d', name: 'Building D Entry', x: 620, y: 315, type: 'building' },
    { id: 'ent_b', name: 'Building B Entry', x: 445, y: 315, type: 'building' },
    { id: 'ent_amph_t', name: 'Amphitheater North', x: 315, y: 380, type: 'building' },
    { id: 'ent_amph_b', name: 'Amphitheater South', x: 315, y: 450, type: 'building' },
    { id: 'ent_amph_l', name: 'Amphitheater West', x: 260, y: 380, type: 'building' },
    { id: 'ent_amph_r', name: 'Amphitheater East', x: 370, y: 380, type: 'building' },
    { id: 'ent_main', name: 'Main Gate Entry', x: 230, y: 380, type: 'entrance' },
    { id: 'ent_arena', name: 'Arena Entry', x: 280, y: 450, type: 'building' },
    { id: 'ent_f', name: 'Building F Entry', x: 485, y: 380, type: 'building' },
    { id: 'ent_a', name: 'Building A Entry', x: 745, y: 380, type: 'building' },
    { id: 'ent_cafe', name: 'Cafeteria Entry', x: 480, y: 510, type: 'building' },
    { id: 'ent_lib', name: 'Library Entry', x: 620, y: 575, type: 'building' },
    { id: 'ent_c', name: 'Building C Entry', x: 505, y: 560, type: 'building' }
];

const edges = [
    // 🧱 CENTRAL SPINE (Main Street)
    { from: 'ent_gate', to: 's_gate', weight: 0 },
    { from: 's_gate', to: 's_node1', weight: 25 },
    { from: 's_node1', to: 's_int1', weight: 30 },
    { from: 's_int1', to: 's_int_d', weight: 50 },
    { from: 's_int_d', to: 's_int2', weight: 40 },
    { from: 's_int2', to: 'con_a', weight: 90 },
    { from: 'con_a', to: 's_int3', weight: 50 },
    { from: 's_int3', to: 'con_lib', weight: 100 },
    { from: 'con_lib', to: 'ent_c', weight: 21 },

    // 🏥 CLINIC & BUILDING D (Horizontal)
    { from: 'ent_clinic', to: 's_int1', weight: 10 },
    { from: 'ent_d', to: 's_int_d', weight: 145 },

    // 🏟️ WEST CLUSTER (Main Gate -> Hub -> Spine)
    { from: 'ent_main', to: 'hub_west', weight: 70 },
    { from: 'hub_west', to: 'ent_amph_l', weight: 0 },
    { from: 'hub_west', to: 's_int2', weight: 235 },
    { from: 'ent_b', to: 's_int_d', weight: 155 },

    // 🤝 LATERAL BUILDING LINKS (Strict Orthogonal)
    { from: 'ent_f', to: 'ent_cafe', weight: 60 },
    { from: 'ent_cafe', to: 's_int3', weight: 145 },

    // 🏟️ ARENA AREA (Orthogonal)
    { from: 'ent_arena', to: 'hub_arena', weight: 20 },
    { from: 'hub_arena', to: 'hub_west', weight: 100 },

    // 🏢 BUILDING A, LIBRARY, C (Horizontal)
    { from: 'ent_a', to: 's_int2', weight: 210 },
    { from: 'ent_f', to: 's_int2', weight: 50 },
    { from: 'ent_lib', to: 'con_lib', weight: 80 },

    // 🏟️ AMPHITHEATER ACCESS (Orthogonal)
    { from: 'ent_amph_t', to: 'ent_amph_l', weight: 85 },
    { from: 'ent_amph_b', to: 'hub_arena', weight: 70 },
    { from: 'ent_amph_r', to: 'con_f', weight: 0 },
    { from: 'con_f', to: 's_int2', weight: 125 }
];

// ===================== APPLICATION STATE =====================
let startPoint = null;
let endPoint = null;
let path = [];
let hoveredPoint = null;
let selectedPoint = null;
let scale = 1;
let offset = { x: 0, y: 0 };

// Get canvas elements
const canvas = document.getElementById('campusCanvas');
const ctx = canvas.getContext('2d');
const tooltip = document.getElementById('tooltip');

// Build adjacency list for Dijkstra (bidirectional graph)
const adjacencyList = buildAdjacencyList();

function buildAdjacencyList() {
    const adjList = new Map();

    // Initialize empty arrays for all points
    points.forEach(point => adjList.set(point.id, []));

    // Add bidirectional edges
    edges.forEach(edge => {
        const fromNeighbors = adjList.get(edge.from) || [];
        const toNeighbors = adjList.get(edge.to) || [];

        const fromPoint = points.find(p => p.id === edge.from);
        const toPoint = points.find(p => p.id === edge.to);

        if (fromPoint && toPoint) {
            fromNeighbors.push({ point: toPoint, weight: edge.weight });
            toNeighbors.push({ point: fromPoint, weight: edge.weight });

            adjList.set(edge.from, fromNeighbors);
            adjList.set(edge.to, toNeighbors);
        }
    });

    return adjList;
}

// ============= DIJKSTRA'S SHORTEST PATH ALGORITHM =============
/**
 * Implementation of Dijkstra's algorithm to find the shortest path
 * between two points in the campus graph
 */
function findShortestPath(start, end) {
    if (!start || !end) {
        console.error('❌ Start or end point is missing');
        return [];
    }

    if (start.id === end.id) {
        console.log('ℹ️ Start and end are the same point');
        return [start];
    }

    console.log(`🔍 Running Dijkstra: ${start.name} → ${end.name} `);

    // Initialize distances and previous nodes
    const distances = new Map();
    const previous = new Map();
    const unvisited = new Set();

    points.forEach(point => {
        distances.set(point.id, point.id === start.id ? 0 : Infinity);
        previous.set(point.id, null);
        unvisited.add(point.id);
    });

    // Main Dijkstra loop
    while (unvisited.size > 0) {
        // Find unvisited node with smallest distance
        let currentId = null;
        let smallestDistance = Infinity;

        unvisited.forEach(id => {
            const distance = distances.get(id);
            if (distance < smallestDistance) {
                smallestDistance = distance;
                currentId = id;
            }
        });

        // No path exists if all remaining nodes are unreachable
        if (currentId === null || smallestDistance === Infinity) {
            console.log('❌ No path found - unreachable destination');
            return [];
        }

        // We found the shortest path to destination
        if (currentId === end.id) {
            console.log('✅ Destination reached!');
            break;
        }

        // Mark current node as visited
        unvisited.delete(currentId);

        // Check all neighbors of current node
        const neighbors = adjacencyList.get(currentId) || [];
        const currentDistance = distances.get(currentId);

        neighbors.forEach(neighbor => {
            if (unvisited.has(neighbor.point.id)) {
                const newDistance = currentDistance + neighbor.weight;
                const oldDistance = distances.get(neighbor.point.id);

                // Found a shorter path to this neighbor
                if (newDistance < oldDistance) {
                    distances.set(neighbor.point.id, newDistance);
                    previous.set(neighbor.point.id, points.find(p => p.id === currentId));
                }
            }
        });
    }

    // Reconstruct the path from end to start
    const resultPath = [];
    let current = end;
    let iterations = 0;
    const maxIterations = points.length + 1;

    while (current && iterations < maxIterations) {
        resultPath.unshift(current);

        if (current.id === start.id) {
            break;
        }

        current = previous.get(current.id);
        iterations++;
    }

    // Validate the path
    if (resultPath.length === 0 || resultPath[0].id !== start.id) {
        console.log('❌ No valid path found');
        return [];
    }

    const totalDistance = distances.get(end.id);
    console.log(`✅ Path found: ${resultPath.length} waypoints, ${Math.round(totalDistance)} units`);
    console.log('📍 Route:', resultPath.map(p => p.name).join(' → '));

    return resultPath;
}
// ==============================================================

// ===================== CANVAS DRAWING FUNCTIONS =====================
function drawGrid() {
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;

    // Calculate visible bounds in world coordinates
    const left = (0 - canvas.width / 2 - offset.x) / scale + canvas.width / 2;
    const top = (0 - canvas.height / 2 - offset.y) / scale + canvas.height / 2;
    const right = (canvas.width - canvas.width / 2 - offset.x) / scale + canvas.width / 2;
    const bottom = (canvas.height - canvas.height / 2 - offset.y) / scale + canvas.height / 2;

    const gridSize = 40;

    // Snap to grid
    const startX = Math.floor(left / gridSize) * gridSize;
    const endX = Math.ceil(right / gridSize) * gridSize;
    const startY = Math.floor(top / gridSize) * gridSize;
    const endY = Math.ceil(bottom / gridSize) * gridSize;

    for (let x = startX; x <= endX; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
        ctx.stroke();
    }

    for (let y = startY; y <= endY; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(right, y);
        ctx.stroke();
    }
}

function drawBuildings() {
    buildings.forEach(building => {
        // Shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;

        // Building body
        if (building.emoji) {
            ctx.save();
            ctx.translate(building.x + building.width / 2, building.y + building.height / 2);
            if (building.rotation) {
                ctx.rotate(building.rotation);
            }
            ctx.font = `${Math.min(building.width, building.height) * 0.8}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(building.emoji, 0, 0);
            ctx.restore();
        } else {
            ctx.fillStyle = building.color;
            ctx.fillRect(building.x, building.y, building.width, building.height);

            // Border
            ctx.strokeStyle = '#1f2937';
            ctx.lineWidth = 2;
            ctx.strokeRect(building.x, building.y, building.width, building.height);
        }

        // Reset shadow
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // Building name label
        ctx.font = 'bold 12px Roboto, Arial, sans-serif';
        ctx.textAlign = 'center';

        const labelX = building.x + building.width / 2;
        let labelY;

        if (building.emoji) {
            if (building.id === 'b5') {
                ctx.textBaseline = 'top';
                labelY = building.y + building.height + 5;
            } else {
                ctx.textBaseline = 'bottom';
                labelY = building.y - 5;
            }
        } else {
            ctx.textBaseline = 'middle';
            labelY = building.y + building.height / 2;
        }

        // Background for text
        const textMetrics = ctx.measureText(building.name);
        const textWidth = textMetrics.width;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';

        if (building.emoji) {
            ctx.fillRect(labelX - textWidth / 2 - 4, labelY - 14, textWidth + 8, 16);
        } else {
            ctx.fillRect(labelX - textWidth / 2 - 4, labelY - 8, textWidth + 8, 16);
        }

        // Text
        ctx.fillStyle = '#ffffff';
        ctx.fillText(building.name, labelX, labelY);
    });
}

function drawEdges() {
    const pointMap = new Map(points.map(p => [p.id, p]));

    edges.forEach(edge => {
        const fromPoint = pointMap.get(edge.from);
        const toPoint = pointMap.get(edge.to);

        if (fromPoint && toPoint) {
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(fromPoint.x, fromPoint.y);
            ctx.lineTo(toPoint.x, toPoint.y);
            ctx.stroke();
        }
    });
}

function drawPoints() {
    points.forEach(point => {
        const isHovered = hoveredPoint?.id === point.id;
        const radius = isHovered ? 8 : 6;

        // Hover glow effect
        if (isHovered) {
            ctx.fillStyle = 'rgba(59, 130, 246, 0.3)';
            ctx.beginPath();
            ctx.arc(point.x, point.y, radius + 4, 0, Math.PI * 2);
            ctx.fill();
        }

        // Point circle
        ctx.fillStyle = getPointColor(point);
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.fill();

        // White border
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
}

function drawMarker(point, color, label) {
    // Outer pulsing ring
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.arc(point.x, point.y, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Main marker circle
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(point.x, point.y, 12, 0, Math.PI * 2);
    ctx.fill();

    // White border
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Label text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Roboto, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, point.x, point.y);
}

function drawPath() {
    if (path.length < 2) return;

    // Draw main path line with glow
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Glow effect
    ctx.shadowColor = 'rgba(59, 130, 246, 0.6)';
    ctx.shadowBlur = 12;

    ctx.beginPath();
    ctx.moveTo(path[0].x, path[0].y);
    for (let i = 1; i < path.length; i++) {
        ctx.lineTo(path[i].x, path[i].y);
    }
    ctx.stroke();

    // Reset shadow
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;

    // Draw direction arrows
    ctx.fillStyle = '#1d4ed8';
    for (let i = 0; i < path.length - 1; i++) {
        const from = path[i];
        const to = path[i + 1];
        const midX = (from.x + to.x) / 2;
        const midY = (from.y + to.y) / 2;

        const angle = Math.atan2(to.y - from.y, to.x - from.x);

        ctx.save();
        ctx.translate(midX, midY);
        ctx.rotate(angle);

        // Arrow shape
        ctx.beginPath();
        ctx.moveTo(8, 0);
        ctx.lineTo(-4, -6);
        ctx.lineTo(-4, 6);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
    }

    // Draw waypoint dots
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;

    for (let i = 1; i < path.length - 1; i++) {
        ctx.beginPath();
        ctx.arc(path[i].x, path[i].y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }
}

function updateCanvas() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Save context for transformations
    ctx.save();

    // Apply zoom and pan
    ctx.translate(canvas.width / 2 + offset.x, canvas.height / 2 + offset.y);
    ctx.scale(scale, scale);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);

    // Draw all layers
    drawGrid();
    drawEdges();
    drawBuildings();

    // Draw the calculated path
    if (path.length > 1) {
        drawPath();
    }

    // Draw navigation points
    drawPoints();

    // Draw start and end markers
    if (startPoint) {
        drawMarker(startPoint, '#10b981', 'S');
    }
    if (endPoint) {
        drawMarker(endPoint, '#ef4444', 'E');
    }

    // Restore context
    ctx.restore();
}

// ===================== HELPER FUNCTIONS =====================
function getPointColor(point) {
    const colors = {
        'building': '#ef4444',
        'intersection': '#8b5cf6',
        'entrance': '#ef4444',
        'emergency': '#ef4444',
        'facility': '#f59e0b'
    };
    return colors[point.type] || '#ef4444';
}

function getFacilityIcon(point) {
    const icons = {
        'medical': '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>',
        'security': '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>',
        'fire-exit': '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>',
        'canteen': '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>',
        'restroom': '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>',
        'parking': '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"></path></svg>',
        'atm': '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>',
        'water': '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>'
    };
    return icons[point.category] || '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>';
}

function calculateDistance() {
    if (path.length < 2) return 0;

    let total = 0;
    for (let i = 0; i < path.length - 1; i++) {
        const dx = path[i + 1].x - path[i].x;
        const dy = path[i + 1].y - path[i].y;
        total += Math.sqrt(dx * dx + dy * dy);
    }

    return total;
}

// ===================== PATH CALCULATION =====================
function calculatePath() {
    if (startPoint && endPoint) {
        console.log('\n='.repeat(50));
        console.log('🗺️   CALCULATING SHORTEST PATH');
        console.log('='.repeat(50));
        console.log(`📍 Start: ${startPoint.name} (${startPoint.id})`);
        console.log(`🎯 End: ${endPoint.name} (${endPoint.id})`);

        // Run Dijkstra's algorithm
        path = findShortestPath(startPoint, endPoint);

        if (path.length > 0) {
            const distance = Math.round(calculateDistance());
            showNotification(`✅ Route found! ${path.length} waypoints • ${distance} m`, 'success');
            console.log('='.repeat(50));
        } else {
            showNotification('❌ No route found between these points', 'error');
            console.log('='.repeat(50));
        }

        updatePathInfo();
        updateCanvas();
    } else {
        path = [];
        updatePathInfo();
        updateCanvas();
    }
}

function updatePathInfo() {
    const infos = [
        { container: 'pathInfo', details: 'pathDetails' },
        { container: 'pathInfoMobile', details: 'pathDetailsMobile' }
    ];

    infos.forEach(({ container, details }) => {
        const infoDiv = document.getElementById(container);
        const detailsP = document.getElementById(details);

        if (path.length > 0) {
            const distance = Math.round(calculateDistance());
            infoDiv.style.display = 'block';
            detailsP.textContent = `${path.length} waypoints • Distance: ${distance} m`;
        } else {
            infoDiv.style.display = 'none';
        }
    });
}

// ===================== UI INITIALIZATION =====================
function initializeDropdowns() {
    const selects = [
        document.getElementById('startLocation'),
        document.getElementById('endLocation'),
        document.getElementById('startLocationMobile'),
        document.getElementById('endLocationMobile')
    ];

    points.forEach(point => {
        const option = document.createElement('option');
        option.value = point.id;
        option.textContent = point.name;
        selects.forEach(select => select.appendChild(option.cloneNode(true)));
    });
}

function initializePanels() {
    const searchGrid = document.getElementById('searchGrid');
    const facilitiesGrid = document.getElementById('facilitiesGrid');
    const emergencyGrid = document.getElementById('emergencyGrid');

    // All points for search
    points.forEach(point => {
        const item = createFacilityItem(point);
        searchGrid.appendChild(item);
    });

    // Facilities only
    points.filter(p => p.type === 'facility').forEach(point => {
        const item = createFacilityItem(point);
        facilitiesGrid.appendChild(item);
    });

    // Emergency only
    points.filter(p => p.type === 'emergency').forEach(point => {
        const item = createFacilityItem(point);
        emergencyGrid.appendChild(item);
    });
}

function createFacilityItem(point) {
    const item = document.createElement('div');
    item.className = 'facility-item';
    item.onclick = () => {
        endPoint = point;
        syncSelects();
        calculatePath();
        showNotification(`🎯 Destination: ${point.name} `, 'success');
        setActiveTab('map');
    };

    const iconColor = getPointColor(point);
    const icon = getFacilityIcon(point);

    item.innerHTML = `
    <div class="facility-icon" style="background: ${iconColor};">
        ${icon}
    </div>
    <div class="facility-info">
        <h3>${point.name}</h3>
        <p>${point.type.charAt(0).toUpperCase() + point.type.slice(1)}</p>
    </div>
`;

    return item;
}

function syncSelects() {
    const selects = [
        ['startLocation', startPoint],
        ['endLocation', endPoint],
        ['startLocationMobile', startPoint],
        ['endLocationMobile', endPoint]
    ];

    selects.forEach(([id, point]) => {
        const select = document.getElementById(id);
        select.value = point ? point.id : '';
    });
}

// ===================== EVENT HANDLERS =====================
// Canvas click handler
canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();

    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Transform coordinates based on zoom/pan
    const transformedX = (clickX - canvas.width / 2 - offset.x) / scale + canvas.width / 2;
    const transformedY = (clickY - canvas.height / 2 - offset.y) / scale + canvas.height / 2;

    // Find clicked point
    const clickedPoint = points.find(point => {
        const distance = Math.sqrt(
            Math.pow(point.x - transformedX, 2) +
            Math.pow(point.y - transformedY, 2)
        );
        return distance < 15 / scale;
    });

    if (clickedPoint) {
        console.log(`👆 Clicked: ${clickedPoint.name} `);

        if (!startPoint) {
            startPoint = clickedPoint;
            showNotification(`📍 Start: ${clickedPoint.name} `, 'success');
        } else if (!endPoint) {
            endPoint = clickedPoint;
            showNotification(`🎯 Destination: ${clickedPoint.name} `, 'success');
        } else {
            // Reset and start over
            startPoint = clickedPoint;
            endPoint = null;
            path = [];
            showNotification(`📍 Start: ${clickedPoint.name} `, 'success');
        }

        selectedPoint = clickedPoint;
        showBottomSheet(clickedPoint);
        syncSelects();
        calculatePath();
    }
});

// Canvas mousemove handler
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const transformedX = (mouseX - canvas.width / 2 - offset.x) / scale + canvas.width / 2;
    const transformedY = (mouseY - canvas.height / 2 - offset.y) / scale + canvas.height / 2;

    // Find hovered point
    const hovered = points.find(point => {
        const distance = Math.sqrt(
            Math.pow(point.x - transformedX, 2) +
            Math.pow(point.y - transformedY, 2)
        );
        return distance < 15 / scale;
    });

    hoveredPoint = hovered || null;

    if (hovered) {
        tooltip.textContent = hovered.name;
        tooltip.style.left = e.clientX + 10 + 'px';
        tooltip.style.top = e.clientY - 30 + 'px';
        tooltip.style.display = 'block';
        canvas.style.cursor = 'pointer';
    } else {
        tooltip.style.display = 'none';
        canvas.style.cursor = 'default';
    }

    updateCanvas();
});

canvas.addEventListener('mouseleave', () => {
    hoveredPoint = null;
    tooltip.style.display = 'none';
    updateCanvas();
});

// Zoom controls
document.getElementById('zoomInBtn').addEventListener('click', () => {
    scale = Math.min(scale * 1.2, 3);
    updateCanvas();
});

document.getElementById('zoomOutBtn').addEventListener('click', () => {
    scale = Math.max(scale / 1.2, 0.5);
    updateCanvas();
});

document.getElementById('resetViewBtn').addEventListener('click', () => {
    scale = 1;
    offset = { x: 0, y: 0 };
    updateCanvas();
});

// Swap and Clear buttons
function setupButtons(swapId, clearId) {
    document.getElementById(swapId).addEventListener('click', () => {
        const temp = startPoint;
        startPoint = endPoint;
        endPoint = temp;
        syncSelects();
        calculatePath();

        if (startPoint && endPoint) {
            showNotification('🔄 Points swapped!', 'success');
        }
    });

    document.getElementById(clearId).addEventListener('click', () => {
        startPoint = null;
        endPoint = null;
        path = [];
        syncSelects();
        updatePathInfo();
        updateCanvas();
        showNotification('🗑️ Route cleared', 'success');
    });
}

setupButtons('swapBtn', 'clearBtn');
setupButtons('swapBtnMobile', 'clearBtnMobile');

// Dropdown handlers
function setupDropdowns(startId, endId) {
    document.getElementById(startId).addEventListener('change', (e) => {
        const selectedId = e.target.value;
        startPoint = selectedId ? points.find(p => p.id === selectedId) : null;

        if (startPoint) {
            console.log(`📍 Start selected: ${startPoint.name} `);
        }

        syncSelects();
        calculatePath();
    });

    document.getElementById(endId).addEventListener('change', (e) => {
        const selectedId = e.target.value;
        endPoint = selectedId ? points.find(p => p.id === selectedId) : null;

        if (endPoint) {
            console.log(`🎯 End selected: ${endPoint.name} `);
        }

        syncSelects();
        calculatePath();
    });
}

setupDropdowns('startLocation', 'endLocation');
setupDropdowns('startLocationMobile', 'endLocationMobile');

// Bottom Navigation
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        const tab = item.dataset.tab;
        setActiveTab(tab);
    });
});

function setActiveTab(tab) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.tab === tab);
    });

    document.querySelectorAll('.panel').forEach(panel => {
        panel.classList.remove('active');
    });

    document.getElementById(tab + 'Panel').classList.add('active');
}

// Locate Button
document.getElementById('locateBtn').addEventListener('click', () => {
    const randomPoint = points[Math.floor(Math.random() * points.length)];
    startPoint = randomPoint;
    syncSelects();
    calculatePath();
    showNotification(`📍 Your location: ${randomPoint.name} `, 'success');
});

// Bottom Sheet
function showBottomSheet(point) {
    const sheet = document.getElementById('bottomSheet');
    document.getElementById('sheetTitle').textContent = point.name;

    let description = `Type: ${point.type.charAt(0).toUpperCase() + point.type.slice(1)} `;
    if (point.category) {
        description += ` • ${point.category.charAt(0).toUpperCase() + point.category.slice(1)} `;
    }

    document.getElementById('sheetDescription').textContent = description;
    sheet.classList.add('active');
}

document.getElementById('sheetClose').addEventListener('click', () => {
    document.getElementById('bottomSheet').classList.remove('active');
});

document.getElementById('sheetSetStart').addEventListener('click', () => {
    if (selectedPoint) {
        startPoint = selectedPoint;
        syncSelects();
        calculatePath();
        showNotification(`📍 Start: ${selectedPoint.name} `, 'success');
    }
    document.getElementById('bottomSheet').classList.remove('active');
});

document.getElementById('sheetSetEnd').addEventListener('click', () => {
    if (selectedPoint) {
        endPoint = selectedPoint;
        syncSelects();
        calculatePath();
        showNotification(`🎯 Destination: ${selectedPoint.name} `, 'success');
    }
    document.getElementById('bottomSheet').classList.remove('active');
});

// Notification
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const text = document.getElementById('notificationText');

    text.textContent = message;
    notification.className = `notification ${type} `;
    notification.style.display = 'flex';

    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Responsive canvas
function resizeCanvas() {
    const container = canvas.parentElement;

    canvas.width = 900;
    canvas.height = 700;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';

    updateCanvas();
}

window.addEventListener('resize', resizeCanvas);

// ===================== APPLICATION START =====================
console.log('\n' + '='.repeat(60));
console.log('🗺️   CAMPUS NAVIGATOR - SHORTEST PATH FINDER');
console.log('='.repeat(60));
console.log(`📍 Total Points: ${points.length} `);
console.log(`🔗 Total Edges: ${edges.length} `);
console.log(`🏢 Total Buildings: ${buildings.length} `);
console.log('🧮 Algorithm: Dijkstra\'s Shortest Path');
console.log('='.repeat(60));
console.log('\n💡 HOW TO USE:');
console.log('  1️⃣  Click on any point on the map to set Start/Destination');
console.log('  2️⃣  Or use the dropdown menus to select points');
console.log('  3️⃣  The shortest path will be calculated automatically');
console.log('  4️⃣  Path will be drawn with arrows showing direction');
console.log('\n' + '='.repeat(60) + '\n');

initializeDropdowns();
initializePanels();
resizeCanvas();
updateCanvas();

console.log('✅ Campus Navigator Ready!\n');
