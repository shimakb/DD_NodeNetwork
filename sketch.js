// Generative node-based network with distance-driven connections
// Focused on emergence, density, and temporal evolution

// --------------------
// Configuration
// --------------------
const NODE_COUNT = 100;
const BASE_SIZE = 800;
const LOOP_DURATION = 10000; // milliseconds

const MIN_CONNECTION_DISTANCE = 50;
const MAX_CONNECTION_DISTANCE = 200;

let nodes = [];

// --------------------
// Setup
// --------------------
function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);

  for (let i = 0; i < NODE_COUNT; i++) {
    nodes.push({
      offset: createVector(
        random(1000),
        random(1000),
        random(1000)
      ),
      position: createVector()
    });
  }

  strokeWeight(1.2);
  noFill();
}

// --------------------
// Draw Loop
// --------------------
function draw() {
  background(0);

  // Normalized loop time (0 → 1)
  let t = millis() % LOOP_DURATION;
  let loopT = t / LOOP_DURATION;
  let angle = loopT * TWO_PI;

  // Smooth rotational motion
  rotateY(angle * 1.5);
  rotateX(angle);

  // Seamless looping using cosine interpolation
  let connectionDistance = lerp(
    MIN_CONNECTION_DISTANCE,
    MAX_CONNECTION_DISTANCE,
    0.5 - 0.5 * cos(angle)
  );

  let zoom = lerp(1.0, 1.8, 0.5 - 0.5 * cos(angle));
  scale(zoom);

  // Loopable noise offsets
  let loopRadius = 1000;
  let nx = cos(angle) * loopRadius;
  let ny = sin(angle) * loopRadius;

  // Update node positions using looped noise
  for (let node of nodes) {
    node.position.x =
      noise(node.offset.x + nx, node.offset.x + ny) * BASE_SIZE -
      BASE_SIZE / 2;

    node.position.y =
      noise(node.offset.y + nx, node.offset.y + ny) * BASE_SIZE -
      BASE_SIZE / 2;

    node.position.z =
      noise(node.offset.z + nx, node.offset.z + ny) * BASE_SIZE -
      BASE_SIZE / 2;
  }

  // Draw connections between nodes based on distance
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      let p1 = nodes[i].position;
      let p2 = nodes[j].position;
      let d = p5.Vector.dist(p1, p2);

      if (d < connectionDistance) {
        stroke(255, map(d, 0, connectionDistance, 120, 10));
        line(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
      }
    }
  }

  // Draw nodes
  for (let node of nodes) {
    push();
    translate(
      node.position.x,
      node.position.y,
      node.position.z
    );
    noStroke();
    fill(255);
    sphere(2);
    pop();
  }
}

// --------------------
// Responsive Canvas
// --------------------
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
