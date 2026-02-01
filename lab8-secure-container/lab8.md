# Lab 8 – Secure Docker Container (Non-Root User)

## Summary of Deliverables

### 1. Dockerfile Created
A secure Dockerfile has been created that:
- Uses `node:18-alpine` as the base image (lightweight and production-ready)
- Creates a non-root user named `appuser` with UID 1001
- Changes ownership of all application files to the non-root user
- Runs the application as the non-root user via the `USER appuser` directive

### 2. Build Verification
**Successful Build**: The Docker image was built successfully as `secure-app:1.0`

### 3. Running Container Verification
**Container is Running**: The container is running on port 3000
- Container ID: 202c0b908ea4d9d6e7a29f5d7d922928ea920ee47390d140d8309cf6b41c4e93
- Container name: secure-app-container

### 4. Non-Root User Verification
**Container is NOT Running as Root**:
```
docker exec secure-app-container whoami
Output: appuser
```

### 5. Application Status
**Application Running Successfully**:
```
Server running on port 3000
Running as: appuser UID: 1001
```

### 6. API Endpoint Test
**API Response**:
```json
{
  "status": "ok",
  "user": "appuser",
  "uid": 1001,
  "hostname": "202c0b908ea4"
}
```

## Why Non-Root Containers Are More Secure

Non-root containers significantly enhance security by limiting the blast radius of potential exploits. If a vulnerability in the application or its dependencies is exploited, the attacker gains only the limited privileges of the non-root user (UID 1001) rather than root privileges, preventing them from modifying system files, installing malware at the system level, or gaining complete control of the container host.
