## **Program: Express.js API for Teacher Records (CRUD Operations)**

CRUD stands for **Create, Read, Update and Delete**. Express.js is used to create API routes to manage teacher records.

### **1. Install Express**

```
npm init -y
npm install express
```

### **2. Create;**`app.js`

### **3. API Routes**

| Method | Route           | Operation           |
| ------ | --------------- | ------------------- |
| POST   | `/teachers`     | Add teacher         |
| GET    | `/teachers`     | Fetch all teachers  |
| GET    | `/teachers/:id` | Fetch teacher by ID |
| PUT    | `/teachers/:id` | Update teacher      |
| DELETE | `/teachers/:id` | Delete teacher      |

### **4. Sample JSON input**

Use this JSON body while testing POST or PUT requests:

```
{
    "name": "Rahul",
    "department": "CSE",
    "experience": 5,
    "email": "rahul@gmail.com"
}
```

### **5. Sample Output**

**POST – Add Teacher**

```
{
    "message": "Teacher added successfully",
    "teacher": {
        "id": 1,
        "name": "Rahul",
        "department": "CSE",
        "experience": 5,
        "email": "rahul@gmail.com"
    }
}
```

**GET – Fetch All Teachers**

```
{
    "message": "Teachers fetched successfully",
    "teachers": [
        {
            "id": 1,
            "name": "Rahul",
            "department": "CSE",
            "experience": 5,
            "email": "rahul@gmail.com"
        }
    ]
}
```

**DELETE – Teacher Not Found**

```
{
    "message": "Teacher not found"
}
```

### **6. How to run**

```
node app.js
```

Server runs at:

`http://localhost:8000`

Use **Postman** to test the API routes. For POST and PUT, select Body → raw → JSON.
or thunder client (VScode extension) can also be used to test the API.

### **7. Important concepts**

| Concept           | Purpose                      |
| ----------------- | ---------------------------- |
| `express()`       | Creates Express application  |
| `express.json()`  | Parses incoming JSON data    |
| `app.post()`      | Creates a new teacher        |
| `app.get()`       | Retrieves teacher records    |
| `app.put()`       | Updates teacher details      |
| `app.delete()`    | Deletes a teacher            |
| `req.body`        | Accesses request data        |
| `req.params.id`   | Accesses teacher ID from URL |
| `res.json()`      | Sends JSON response          |
| `res.status(400)` | Sends bad request error      |
| `res.status(404)` | Sends not found error        |

**Exam tip:** Remember the five routes in order: `POST → GET → GET by ID → PUT → DELETE`.

*Note: This simple exam program stores records in an array, so data is lost when the server restarts. It does not use a database.*