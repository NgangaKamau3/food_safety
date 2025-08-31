#!/bin/bash
# Load testing script for grids.co.ke API

# Check if k6 is installed
if ! command -v k6 &> /dev/null; then
    echo "k6 is not installed. Installing now..."
    curl -s https://packagecloud.io/install/repositories/k6/k6/script.deb.sh | sudo bash
    sudo apt-get install k6
fi

# Create a temporary directory for test scripts
mkdir -p /tmp/grids-load-tests

# Base URL for the API
API_BASE_URL=${1:-"https://api.grids.co.ke"}
VUS=${2:-10}  # Virtual Users
DURATION=${3:-"30s"}

echo "Creating test scripts..."

# 1. Homepage and public dashboard load test
cat > /tmp/grids-load-tests/public.js << EOF
import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  vus: ${VUS},
  duration: '${DURATION}',
};

export default function() {
  // Homepage test
  const homepage = http.get('${API_BASE_URL}/');
  check(homepage, {
    'homepage status is 200': (r) => r.status === 200,
    'homepage loads in less than 500ms': (r) => r.timings.duration < 500,
  });
  
  // Public dashboard API test
  const dashboard = http.get('${API_BASE_URL}/api/v1/public/dashboard');
  check(dashboard, {
    'dashboard status is 200': (r) => r.status === 200,
    'dashboard loads in less than 200ms': (r) => r.timings.duration < 200,
  });
  
  sleep(1);
}
EOF

# 2. Restaurant login and operations test
cat > /tmp/grids-load-tests/restaurant.js << EOF
import http from 'k6/http';
import { sleep, check } from 'k6';
import { SharedArray } from 'k6/data';

// Simulated restaurant users
const restaurants = new SharedArray('restaurants', function() {
  return [
    { username: 'restaurant1', password: 'password123' },
    { username: 'restaurant2', password: 'password123' },
    { username: 'restaurant3', password: 'password123' }
  ];
});

export const options = {
  stages: [
    { duration: '10s', target: ${VUS} },
    { duration: '${DURATION}', target: ${VUS} },
    { duration: '5s', target: 0 },
  ],
};

export default function() {
  const restaurant = restaurants[Math.floor(Math.random() * restaurants.length)];
  
  // Login
  const loginRes = http.post('${API_BASE_URL}/api/v1/auth/login', JSON.stringify({
    username: restaurant.username,
    password: restaurant.password
  }), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  check(loginRes, {
    'login successful': (r) => r.status === 200 && r.json('token') !== undefined,
  });
  
  if (loginRes.status === 200) {
    const token = loginRes.json('token');
    const authHeaders = {
      'Authorization': \`Bearer \${token}\`,
      'Content-Type': 'application/json'
    };
    
    // Get restaurant profile
    const profileRes = http.get('${API_BASE_URL}/api/v1/restaurant/profile', {
      headers: authHeaders
    });
    
    check(profileRes, {
      'profile fetch successful': (r) => r.status === 200,
    });
    
    // List food items
    const foodItemsRes = http.get('${API_BASE_URL}/api/v1/restaurant/food-items', {
      headers: authHeaders
    });
    
    check(foodItemsRes, {
      'food items fetch successful': (r) => r.status === 200,
    });
    
    // Add a food item (random data)
    const addFoodRes = http.post('${API_BASE_URL}/api/v1/restaurant/food-items', JSON.stringify({
      name: \`Test Food \${Date.now()}\`,
      quantity: Math.floor(Math.random() * 10) + 1,
      expiry_date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
      description: 'Test food item for load testing'
    }), {
      headers: authHeaders
    });
    
    check(addFoodRes, {
      'add food item successful': (r) => r.status === 201,
    });
  }
  
  sleep(2);
}
EOF

# 3. NGO login and operations test
cat > /tmp/grids-load-tests/ngo.js << EOF
import http from 'k6/http';
import { sleep, check } from 'k6';
import { SharedArray } from 'k6/data';

// Simulated NGO users
const ngos = new SharedArray('ngos', function() {
  return [
    { username: 'ngo1', password: 'password123' },
    { username: 'ngo2', password: 'password123' }
  ];
});

export const options = {
  stages: [
    { duration: '10s', target: ${VUS} },
    { duration: '${DURATION}', target: ${VUS} },
    { duration: '5s', target: 0 },
  ],
};

export default function() {
  const ngo = ngos[Math.floor(Math.random() * ngos.length)];
  
  // Login
  const loginRes = http.post('${API_BASE_URL}/api/v1/auth/login', JSON.stringify({
    username: ngo.username,
    password: ngo.password
  }), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  check(loginRes, {
    'login successful': (r) => r.status === 200 && r.json('token') !== undefined,
  });
  
  if (loginRes.status === 200) {
    const token = loginRes.json('token');
    const authHeaders = {
      'Authorization': \`Bearer \${token}\`,
      'Content-Type': 'application/json'
    };
    
    // Get NGO profile
    const profileRes = http.get('${API_BASE_URL}/api/v1/ngo/profile', {
      headers: authHeaders
    });
    
    check(profileRes, {
      'profile fetch successful': (r) => r.status === 200,
    });
    
    // Search available food
    const searchRes = http.get('${API_BASE_URL}/api/v1/ngo/available-food', {
      headers: authHeaders
    });
    
    check(searchRes, {
      'food search successful': (r) => r.status === 200,
    });
    
    // Request a pickup (if food items are available)
    if (searchRes.status === 200 && searchRes.json().length > 0) {
      const foodItems = searchRes.json();
      const randomItem = foodItems[Math.floor(Math.random() * foodItems.length)];
      
      const pickupRes = http.post('${API_BASE_URL}/api/v1/ngo/request-pickup', JSON.stringify({
        food_item_id: randomItem.id,
        pickup_date: new Date(Date.now() + 3600000).toISOString(), // 1 hour from now
        notes: 'Load test pickup request'
      }), {
        headers: authHeaders
      });
      
      check(pickupRes, {
        'pickup request successful': (r) => r.status === 201,
      });
    }
  }
  
  sleep(2);
}
EOF

echo "Running load tests..."

echo "----- Public Endpoints Test -----"
k6 run /tmp/grids-load-tests/public.js

echo "----- Restaurant Operations Test -----"
k6 run /tmp/grids-load-tests/restaurant.js

echo "----- NGO Operations Test -----"
k6 run /tmp/grids-load-tests/ngo.js

echo "Load testing completed. Check the results above for performance metrics."
echo "For detailed analysis, consider running with the --out option to export results to a dashboard."

# Cleanup
rm -rf /tmp/grids-load-tests
