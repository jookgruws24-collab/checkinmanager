# Data Model: Employee Check-in System

## Entities

### Employee
```sql
CREATE TABLE Employees (
    id UUID PRIMARY KEY,
    employee_id VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

### Workplace
```sql
CREATE TABLE Workplaces (
    id UUID PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    latitude DECIMAL(10,8) NOT NULL,
    longitude DECIMAL(11,8) NOT NULL,
    allowed_radius INTEGER NOT NULL DEFAULT 250,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP NOT NULL
);
```

### WorkplaceAssignment
```sql
CREATE TABLE WorkplaceAssignments (
    id UUID PRIMARY KEY,
    employee_id UUID REFERENCES Employees(id),
    workplace_id UUID REFERENCES Workplaces(id),
    start_date DATE NOT NULL,
    end_date DATE,
    created_at TIMESTAMP NOT NULL,
    CONSTRAINT active_assignment UNIQUE (employee_id, workplace_id, end_date)
);
```

### AttendanceRecord
```sql
CREATE TABLE AttendanceRecords (
    id UUID PRIMARY KEY,
    employee_id UUID REFERENCES Employees(id),
    workplace_id UUID REFERENCES Workplaces(id),
    check_in_time TIMESTAMP NOT NULL,
    check_in_location POINT NOT NULL,
    check_out_time TIMESTAMP,
    check_out_location POINT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

## Indexes
```sql
CREATE INDEX idx_employee_id ON Employees(employee_id);
CREATE INDEX idx_workplace_location ON Workplaces(latitude, longitude);
CREATE INDEX idx_attendance_date ON AttendanceRecords(check_in_time);
CREATE INDEX idx_active_assignments ON WorkplaceAssignments(employee_id) WHERE end_date IS NULL;
```