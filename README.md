# REGISTER USER
curl -X POST http://localhost:3000/api/register -H "Content-Type: application/json" -d "{\"fullName\":\"John Doe\",\"email\":\"joe@example.com\",\"password\":\"password123\",\"birthDate\":\"1990-01-01\"}"

# REGISTER ADMIN USER
curl -X POST http://localhost:3000/api/register -H "Content-Type: application/json" -d "{\"fullName\":\"Admin User\",\"email\":\"adminn@example.com\",\"password\":\"admin123\",\"birthDate\":\"1985-01-01\",\"role\":\"admin\"}"

# LOGIN AS USER
curl -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d "{\"email\":\"joe@example.com\",\"password\":\"password123\"}"

# LOGIN AS ADMIN
curl -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d "{\"email\":\"adminn@example.com\",\"password\":\"admin123\"}"

# GET USER BY ID (replace ID and token)
curl -X GET http://localhost:3000/api/users/user_ID -H "Authorization: Bearer USER_TOKEN"

# GET ALL USERS (Admin Only - use admin token)
curl -X GET http://localhost:3000/api/users -H "Authorization: Bearer ADMIN_TOKEN"

# GET ALL USERS WITH FILTERS (Admin Only)
curl -X GET "http://localhost:3000/api/users?role=user&status=active" -H "Authorization: Bearer ADMIN_TOKEN"

# BLOCK USER - SELF (User blocks themselves)
curl -X PATCH http://localhost:3000/api/users/user_ID/status -H "Authorization: Bearer JOE_TOKEN" -H "Content-Type: application/json" -d "{\"status\":\"inactive\"}"

# BLOCK USER - ADMIN (Admin blocks User)
curl -X PATCH http://localhost:3000/api/users/69949946cb57e3dae848db11/status -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"status\":\"inactive\"}"

# UNBLOCK USER - ADMIN
curl -X PATCH http://localhost:3000/api/users/69949946cb57e3dae848db11/status -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"status\":\"active\"}"
