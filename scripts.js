// 1. Your initial data structure
let data = [
    { name: 'Motor 1', speed: 100, direction: 'forward' },
    { name: 'Motor 2', speed: 0, direction: 'stopped' },
    { name: 'Motor 3', speed: 0, direction: 'stopped' }
];

const container = document.getElementById('main-content');

// 2. Function to randomize the motor states
function updateMotorData() {
    const directions = ['forward', 'backward', 'stopped'];

    data = data.map(motor => {
        // Random speed between 0 and 500
        const randomSpeed = Math.floor(Math.random() * 501);
        // Random direction from the array
        const randomDir = directions[Math.floor(Math.random() * directions.length)];

        return {
            ...motor,
            speed: randomDir === 'stopped' ? 0 : randomSpeed,
            direction: randomDir
        };
    });

    renderCards();
}

// 3. Function to display the cards in the DOM
function renderCards() {
    container.innerHTML = ''; // Clear previous cards

    data.forEach(motor => {
        const card = document.createElement('div');
        card.className = 'motor-card';
        
        // Dynamic styling: change color based on status
        const statusColor = motor.direction === 'stopped' ? 'red' : 'green';

        card.innerHTML = `
            <h3>${motor.name}</h3>
            <p><strong>Speed:</strong> ${motor.speed} RPM</p>
            <p><strong>Status:</strong> <span style="color: ${statusColor}">${motor.direction.toUpperCase()}</span></p>
        `;
        container.appendChild(card);
    });
}

// 4. Update the UI every 2 seconds
setInterval(updateMotorData, 2000);

// Initial call to show data immediately
updateMotorData();