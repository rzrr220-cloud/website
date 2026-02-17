export const campusData = {
    nodes: [
        { id: 'main-gate', name: 'Main Gate', type: 'entry', x: 50, y: 550 },
        { id: 'admin-block', name: 'Admin Block', type: 'admin', x: 150, y: 450 },
        { id: 'library', name: 'Central Library', type: 'academic', x: 300, y: 400 },
        { id: 'cs-dept', name: 'Computer Science Dept', type: 'academic', x: 450, y: 350 },
        { id: 'eng-dept', name: 'Engineering Dept', type: 'academic', x: 450, y: 500 },
        { id: 'cafeteria', name: 'Cafeteria', type: 'facility', x: 300, y: 600 },
        { id: 'auditorium', name: 'Auditorium', type: 'facility', x: 600, y: 450 },
        { id: 'hostel-a', name: 'Hostel A', type: 'residential', x: 700, y: 200 },
        { id: 'hostel-b', name: 'Hostel B', type: 'residential', x: 700, y: 650 },
        { id: 'sports-complex', name: 'Sports Complex', type: 'facility', x: 850, y: 400 },
        { id: 'health-center', name: 'Health Center', type: 'emergency', x: 200, y: 250, emergency: true },
        { id: 'parking-lot', name: 'Parking Lot', type: 'facility', x: 100, y: 650 },
        { id: 'prayer-room', name: 'Prayer Room', type: 'facility', x: 550, y: 600 },
        { id: 'restroom-1', name: 'Restroom (North)', type: 'facility', x: 400, y: 200 },
        { id: 'restroom-2', name: 'Restroom (South)', type: 'facility', x: 400, y: 700 }
    ],
    edges: [
        { from: 'main-gate', to: 'admin-block', weight: 150 },
        { from: 'main-gate', to: 'parking-lot', weight: 120 },
        { from: 'admin-block', to: 'library', weight: 160 },
        { from: 'admin-block', to: 'health-center', weight: 210 },
        { from: 'library', to: 'cs-dept', weight: 160 },
        { from: 'library', to: 'cafeteria', weight: 200 },
        { from: 'library', to: 'restroom-1', weight: 220 },
        { from: 'cs-dept', to: 'eng-dept', weight: 150 },
        { from: 'cs-dept', to: 'auditorium', weight: 180 },
        { from: 'eng-dept', to: 'prayer-room', weight: 140 },
        { from: 'cafeteria', to: 'eng-dept', weight: 180 },
        { from: 'cafeteria', to: 'parking-lot', weight: 210 },
        { from: 'auditorium', to: 'hostel-a', weight: 270 },
        { from: 'auditorium', to: 'hostel-b', weight: 220 },
        { from: 'auditorium', to: 'sports-complex', weight: 260 },
        { from: 'hostel-a', to: 'restroom-1', weight: 350 }, // Long path
        { from: 'hostel-b', to: 'restroom-2', weight: 310 },
        { from: 'prayer-room', to: 'hostel-b', weight: 160 },
        { from: 'health-center', to: 'restroom-1', weight: 210 }
    ],
    facilities: [
        { type: 'Cafeteria', id: 'cafeteria', icon: '☕' },
        { type: 'Prayer Room', id: 'prayer-room', icon: '🕌' },
        { type: 'Restrooms', ids: ['restroom-1', 'restroom-2'], icon: '🚻' },
        { type: 'Parking', id: 'parking-lot', icon: '🅿️' }
    ],
    emergency: {
        locationId: 'health-center',
        contact: '123-456-7890',
        message: 'Visit Health Center for immediate assistance.'
    }
};
