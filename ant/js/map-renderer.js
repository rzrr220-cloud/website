export class MapRenderer {
    constructor(canvasId, campusData) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.nodes = campusData.nodes;
        this.edges = campusData.edges;

        this.transform = { x: 0, y: 0, scale: 1 };
        this.isDragging = false;
        this.lastMouse = { x: 0, y: 0 };

        this.selectedNodeId = null;
        this.path = null; // { path: [], distance: 0 }

        this.onNodeClick = null; // Callback

        this.resize();
        window.addEventListener('resize', () => this.resize());

        this.setupInteractions();
        this.draw();
    }

    resize() {
        this.canvas.width = this.canvas.parentElement.clientWidth;
        this.canvas.height = this.canvas.parentElement.clientHeight;
        this.draw();
    }

    // Coordinate conversion
    toScreen(x, y) {
        return {
            x: x * this.transform.scale + this.transform.x,
            y: y * this.transform.scale + this.transform.y
        };
    }

    toWorld(x, y) {
        return {
            x: (x - this.transform.x) / this.transform.scale,
            y: (y - this.transform.y) / this.transform.scale
        };
    }

    setupInteractions() {
        // Zoom (Wheel)
        this.canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            const zoomSensitivity = 0.001;
            const delta = -e.deltaY * zoomSensitivity;
            const newScale = Math.min(Math.max(0.5, this.transform.scale + delta), 4);

            // Zoom towards mouse pointer
            const mouseWorld = this.toWorld(e.offsetX, e.offsetY);

            this.transform.x -= mouseWorld.x * (newScale - this.transform.scale);
            this.transform.y -= mouseWorld.y * (newScale - this.transform.scale);
            this.transform.scale = newScale;

            this.draw();
        });

        // Pan (Drag)
        this.canvas.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            this.lastMouse = { x: e.offsetX, y: e.offsetY };
            this.canvas.style.cursor = 'grabbing';
        });

        window.addEventListener('mouseup', () => {
            this.isDragging = false;
            this.canvas.style.cursor = 'grab';
        });

        this.canvas.addEventListener('mousemove', (e) => {
            if (this.isDragging) {
                const dx = e.offsetX - this.lastMouse.x;
                const dy = e.offsetY - this.lastMouse.y;
                this.transform.x += dx;
                this.transform.y += dy;
                this.lastMouse = { x: e.offsetX, y: e.offsetY };
                this.draw();
            }
        });

        // Click (Select Node)
        this.canvas.addEventListener('click', (e) => {
            if (this.isDragging) return; // Prevent click after drag

            const clickPos = this.toWorld(e.offsetX, e.offsetY);
            const clickedNode = this.nodes.find(node => {
                // Determine radius based on zoom? No, fixed world size
                const dx = node.x - clickPos.x;
                const dy = node.y - clickPos.y;
                return Math.sqrt(dx * dx + dy * dy) < 20; // Hit radius
            });

            if (clickedNode) {
                this.selectedNodeId = clickedNode.id;
                if (this.onNodeClick) this.onNodeClick(clickedNode);
            } else {
                this.selectedNodeId = null;
                // Optional: deselect
            }
            this.draw();
        });

        // Touch support for mobile (basic pan)
        this.canvas.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                this.isDragging = true;
                const touch = e.touches[0];
                const rect = this.canvas.getBoundingClientRect();
                this.lastMouse = { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
            }
        });

        this.canvas.addEventListener('touchmove', (e) => {
            if (this.isDragging && e.touches.length === 1) {
                e.preventDefault();
                const touch = e.touches[0];
                const rect = this.canvas.getBoundingClientRect();
                const x = touch.clientX - rect.left;
                const y = touch.clientY - rect.top;

                const dx = x - this.lastMouse.x;
                const dy = y - this.lastMouse.y;

                this.transform.x += dx;
                this.transform.y += dy;
                this.lastMouse = { x, y };
                this.draw();
            }
        });

        this.canvas.addEventListener('touchend', () => {
            this.isDragging = false;
        });
    }

    setPath(pathResult) {
        this.path = pathResult;
        this.draw();
    }

    selectNode(nodeId) {
        this.selectedNodeId = nodeId;
        // Center view on node
        const node = this.nodes.find(n => n.id === nodeId);
        if (node) {
            // Simple centering logic
            this.transform.x = (this.canvas.width / 2) - (node.x * this.transform.scale);
            this.transform.y = (this.canvas.height / 2) - (node.y * this.transform.scale);
        }
        this.draw();
    }

    zoomIn() {
        this.transform.scale = Math.min(4, this.transform.scale * 1.2);
        this.draw();
    }

    zoomOut() {
        this.transform.scale = Math.max(0.5, this.transform.scale / 1.2);
        this.draw();
    }

    draw() {
        // Clear screen
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.save();
        this.ctx.translate(this.transform.x, this.transform.y);
        this.ctx.scale(this.transform.scale, this.transform.scale);

        // 1. Draw Edges
        this.ctx.lineWidth = 4;
        this.ctx.strokeStyle = '#d0d0d0';
        this.ctx.lineCap = 'round';

        this.edges.forEach(edge => {
            const start = this.nodes.find(n => n.id === edge.from);
            const end = this.nodes.find(n => n.id === edge.to);
            if (start && end) {
                this.ctx.beginPath();
                this.ctx.moveTo(start.x, start.y);
                this.ctx.lineTo(end.x, end.y);
                this.ctx.stroke();
            }
        });

        // 2. Draw Active Path
        if (this.path && this.path.path.length > 0) {
            this.ctx.lineWidth = 6;
            this.ctx.strokeStyle = '#4285F4'; // Primary Blue
            this.ctx.beginPath();

            for (let i = 0; i < this.path.path.length - 1; i++) {
                const uId = this.path.path[i];
                const vId = this.path.path[i + 1];
                const u = this.nodes.find(n => n.id === uId);
                const v = this.nodes.find(n => n.id === vId);

                if (u && v) {
                    this.ctx.moveTo(u.x, u.y);
                    this.ctx.lineTo(v.x, v.y);
                }
            }
            this.ctx.stroke();
        }

        // 3. Draw Nodes (Buildings)
        this.nodes.forEach(node => {
            const isSelected = this.selectedNodeId === node.id;
            const isPathStart = this.path && this.path.path[0] === node.id;
            const isPathEnd = this.path && this.path.path[this.path.path.length - 1] === node.id;

            // Draw shadow/glow if selected
            if (isSelected || isPathStart || isPathEnd) {
                this.ctx.beginPath();
                this.ctx.arc(node.x, node.y, 18, 0, Math.PI * 2);
                this.ctx.fillStyle = 'rgba(66, 133, 244, 0.3)';
                this.ctx.fill();
            }

            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, 10, 0, Math.PI * 2);

            if (node.emergency) {
                this.ctx.fillStyle = '#EA4335'; // Red for emergency
            } else if (isPathStart) {
                this.ctx.fillStyle = '#FFFFFF'; // White center
                this.ctx.strokeStyle = '#34A853'; // Green border
                this.ctx.lineWidth = 4;
                this.ctx.stroke();
            } else if (isPathEnd) {
                this.ctx.fillStyle = '#EA4335'; // Red center
            } else {
                this.ctx.fillStyle = '#5F6368'; // Gray default
            }

            if (isSelected) {
                this.ctx.fillStyle = '#4285F4'; // Blue selected
            }

            this.ctx.fill();

            // Text Label
            this.ctx.fillStyle = '#202124';
            this.ctx.font = 'bold 12px Inter';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(node.name, node.x, node.y + 20);
        });

        this.ctx.restore();
    }
}
