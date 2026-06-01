# CloudTask Full-Stack Deployment

CloudTask is a production-style full-stack task manager application built for a Cloud Engineering final project.

This project demonstrates how to deploy and operate a full-stack application using Docker, Docker Compose, Nginx reverse proxy, PostgreSQL, Prometheus, Grafana, cAdvisor, and Node Exporter.

The main focus of this project is not only building an application, but also showing practical Cloud Engineering and DevOps workflows such as containerization, reverse proxy, monitoring, secret management, scaling strategy, and deployment documentation.

---

## Project Summary

CloudTask is a simple task manager application with a frontend, backend API, database, reverse proxy, and monitoring stack.

The application runs locally using Docker Compose and is prepared for cloud deployment using AWS EC2 or VPS.

### Key Features

* Full-stack application deployment
* React frontend
* Node.js backend API
* PostgreSQL database
* Nginx reverse proxy
* Dockerized services
* Prometheus monitoring
* Grafana dashboard interface
* cAdvisor container metrics
* Node Exporter host metrics
* Secure environment variable management
* Manual backend scaling strategy
* Project screenshots and live documentation

---

## Problem Statement

Manual deployment is often slow, inconsistent, and difficult to troubleshoot.

Common problems in manual deployment include:

* Different setup between local and server environments
* Secrets stored directly inside source code
* Backend and database exposed directly to the public
* No visibility into container or server health
* Difficult troubleshooting when services fail
* No clear scaling strategy
* No structured deployment documentation

---

## Solution

This project solves those problems using a containerized deployment approach.

The solution includes:

* Docker Compose to run all services consistently
* Nginx as the single public entry point
* PostgreSQL as the application database
* Prometheus for metrics collection
* Grafana for dashboard visualization
* cAdvisor for container metrics
* Node Exporter for host metrics
* `.env` for local secrets
* `.env.example` as a safe environment template
* `.gitignore` to prevent sensitive files from being committed
* Manual backend scaling using Docker Compose
* Screenshots as deployment evidence

---

## Architecture

```text
User / Browser
      |
      v
Nginx Reverse Proxy
      |
      |----------------------|
      v                      v
Frontend Container       Backend API Container
                              |
                              v
                       PostgreSQL Database


Monitoring Stack:

Prometheus
   |
   |----------------------|
   v                      v
cAdvisor              Node Exporter
(Container Metrics)   (Host Metrics)

Grafana
   |
   v
Prometheus Datasource
```

---

## Tech Stack

| Component                   | Technology     |
| --------------------------- | -------------- |
| Frontend                    | React + Vite   |
| Backend                     | Node.js        |
| Database                    | PostgreSQL     |
| Reverse Proxy               | Nginx          |
| Containerization            | Docker         |
| Multi-service Orchestration | Docker Compose |
| Monitoring                  | Prometheus     |
| Dashboard                   | Grafana        |
| Container Metrics           | cAdvisor       |
| Host Metrics                | Node Exporter  |
| CI/CD                       | GitHub Actions |
| Deployment Target           | AWS EC2 / VPS  |

---

## Repository Structure

```text
cloudtask-fullstack-deployment/
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── src/
│       ├── db.js
│       ├── server.js
│       └── smoke.test.js
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── index.html
│   └── src/
│       ├── App.jsx
│       └── App.css
├── nginx/
│   └── default.conf
├── monitoring/
│   └── prometheus/
│       └── prometheus.yml
├── docs/
│   └── live/
│       └── deployment-log.md
├── screenshots/
│   ├── api-tasks-health.png
│   ├── app-local.png
│   ├── docker-compose-ps.png
│   ├── grafana-local.png
│   ├── project-structure.png
│   └── prometheus-dashboard.png
├── scripts/
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## Services

| Service       | Description                            | Port          |
| ------------- | -------------------------------------- | ------------- |
| nginx         | Reverse proxy for frontend and backend | 80            |
| frontend      | React frontend served by Nginx         | Internal 80   |
| backend       | Node.js API service                    | Internal 3000 |
| postgres      | PostgreSQL database                    | Internal 5432 |
| prometheus    | Metrics collection                     | 9090          |
| grafana       | Monitoring dashboard interface         | 3001          |
| cadvisor      | Container metrics exporter             | Internal 8080 |
| node-exporter | Host metrics exporter                  | Internal 9100 |

---

## Environment Variables

This project uses `.env` for local environment variables.

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Example `.env.example`:

```env
POSTGRES_DB=cloudtask_db
POSTGRES_USER=cloudtask_user
POSTGRES_PASSWORD=change_this_password

DB_HOST=postgres
DB_PORT=5432
DB_NAME=cloudtask_db
DB_USER=cloudtask_user
DB_PASSWORD=change_this_password

GRAFANA_ADMIN_USER=admin
GRAFANA_ADMIN_PASSWORD=change_this_grafana_password

DOCKERHUB_USERNAME=yourdockerhubusername
```

Important:

```text
Do not commit .env to GitHub.
Only commit .env.example.
```

---

## Local Deployment

### 1. Clone Repository

```bash
git clone https://github.com/adhelia2027-koboy/cloudtask-fullstack-deployment.git
cd cloudtask-fullstack-deployment
```

### 2. Create Environment File

```bash
cp .env.example .env
```

Edit the environment values:

```bash
nano .env
```

### 3. Build Docker Images

```bash
docker compose build
```

### 4. Start All Services

```bash
docker compose up -d
```

### 5. Check Running Containers

```bash
docker compose ps
```

Expected services:

```text
backend
frontend
postgres
nginx
prometheus
grafana
cadvisor
node-exporter
```

---

## Application URLs

| Component            | URL                           |
| -------------------- | ----------------------------- |
| Frontend Application | http://localhost              |
| Backend Health Check | http://localhost/api/health   |
| Tasks API            | http://localhost/api/tasks    |
| Prometheus           | http://localhost:9090         |
| Prometheus Targets   | http://localhost:9090/targets |
| Grafana              | http://localhost:3001         |

---

## API Test

### Health Check

```bash
curl http://localhost/api/health
```

Expected output:

```json
{
  "status": "ok",
  "database": "connected",
  "service": "cloudtask-backend"
}
```

### Get Tasks

```bash
curl http://localhost/api/tasks
```

Expected output when database is empty:

```json
[]
```

### Add Task

```bash
curl -X POST http://localhost/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Prepare final project documentation"}'
```

---

## Monitoring

This project includes monitoring using Prometheus and Grafana.

Prometheus collects metrics from:

* Prometheus itself
* cAdvisor
* Node Exporter

Open Prometheus:

```text
http://localhost:9090
```

Open Prometheus targets:

```text
http://localhost:9090/targets
```

Expected target status:

```text
prometheus      UP
cadvisor        UP
node-exporter   UP
```

Open Grafana:

```text
http://localhost:3001
```

Grafana login uses the values from `.env`:

```text
Username: admin
Password: value from GRAFANA_ADMIN_PASSWORD
```

Prometheus datasource URL for Grafana:

```text
http://prometheus:9090
```

---

## Security Implementation

Security practices used in this project:

* Secrets are stored in `.env`
* `.env` is ignored by Git
* `.env.example` is provided as a safe template
* PostgreSQL is not exposed directly to the host
* Backend is not exposed directly to the host
* Nginx acts as the public reverse proxy
* Docker networks separate application and monitoring services
* SSH private keys and backup files are ignored by Git

Current `.gitignore`:

```gitignore
.env
*.pem
node_modules/
dist/
backups/
.DS_Store
*.log
*.bak
*.save
```

---

## Scaling Strategy

The backend service is prepared for manual scaling using Docker Compose.

Example command:

```bash
docker compose up -d --scale backend=2
```

The backend service does not use a fixed `container_name`, so Docker Compose can create multiple backend containers.

Scaling concept:

```text
Nginx Reverse Proxy
        |
        v
Backend Container 1
Backend Container 2
```

Future scaling improvements:

* AWS ECS Service Auto Scaling
* Kubernetes Horizontal Pod Autoscaler
* Load balancer health checks
* Managed database with Amazon RDS

---

## Screenshots

The following screenshots are stored in the `screenshots/` directory and are used as evidence for local deployment, API testing, container status, monitoring, and project structure.

| No | Screenshot                  | File Name                              | Description                                                                                                                                |
| -- | --------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1  | Application Running Locally | `screenshots/app-local.png`            | Shows the CloudTask frontend running successfully on `http://localhost`.                                                                   |
| 2  | Docker Compose Services     | `screenshots/docker-compose-ps.png`    | Shows all Docker Compose services running, including frontend, backend, database, Nginx, Prometheus, Grafana, cAdvisor, and Node Exporter. |
| 3  | API Health and Tasks Test   | `screenshots/api-tasks-health.png`     | Shows API testing results for `/api/health` and `/api/tasks`, including successful database connection.                                    |
| 4  | Prometheus Targets          | `screenshots/prometheus-dashboard.png` | Shows Prometheus running and monitoring targets such as Prometheus, cAdvisor, and Node Exporter.                                           |
| 5  | Grafana Running Locally     | `screenshots/grafana-local.png`        | Shows Grafana running locally as the monitoring dashboard interface.                                                                       |
| 6  | Project Structure           | `screenshots/project-structure.png`    | Shows the project directory structure used for the full-stack deployment.                                                                  |

### 1. Application Running Locally

File: `screenshots/app-local.png`

![Application Running Locally](screenshots/app-local.png)

### 2. Docker Compose Services

File: `screenshots/docker-compose-ps.png`

![Docker Compose Services](screenshots/docker-compose-ps.png)

### 3. API Health and Tasks Test

File: `screenshots/api-tasks-health.png`

![API Health and Tasks Test](screenshots/api-tasks-health.png)

### 4. Prometheus Targets

File: `screenshots/prometheus-dashboard.png`

![Prometheus Targets](screenshots/prometheus-dashboard.png)

### 5. Grafana Running Locally

File: `screenshots/grafana-local.png`

![Grafana Running Locally](screenshots/grafana-local.png)

### 6. Project Structure

File: `screenshots/project-structure.png`

![Project Structure](screenshots/project-structure.png)

---

## Current Local Test Result

Local deployment has been tested successfully.

Health check result:

```json
{
  "status": "ok",
  "database": "connected",
  "service": "cloudtask-backend"
}
```

Tasks API result:

```json
[]
```

Container status:

```text
backend        Up
frontend       Up
postgres       Up
nginx          Up
prometheus     Up
grafana        Up
cadvisor       Up healthy
node-exporter  Up
```

---

## CI/CD Plan

This project is prepared for GitHub Actions CI/CD.

Recommended workflow:

```text
Push to main branch
      |
      v
GitHub Actions
      |
      v
Install dependencies
      |
      v
Run tests
      |
      v
Build Docker images
      |
      v
Push images to Docker Hub
      |
      v
SSH to cloud server
      |
      v
Pull latest images
      |
      v
Restart Docker Compose services
      |
      v
Run health check
```

Required GitHub Secrets:

```text
DOCKERHUB_USERNAME
DOCKERHUB_TOKEN
EC2_HOST
EC2_USER
EC2_SSH_KEY
```

---

## Cloud Deployment Plan

Recommended deployment target:

```text
AWS EC2 or VPS
```

Recommended exposed ports:

| Port | Purpose                            |
| ---- | ---------------------------------- |
| 22   | SSH                                |
| 80   | HTTP application                   |
| 443  | HTTPS, optional                    |
| 9090 | Prometheus, optional or restricted |
| 3001 | Grafana, optional or restricted    |

For production usage, monitoring ports should be restricted or protected.

---

## Final Project Submission Checklist

| Requirement             | Status                       |
| ----------------------- | ---------------------------- |
| Git repository          | Pending GitHub push          |
| CI/CD pipeline link     | Pending GitHub Actions setup |
| Live application URL    | Pending cloud deployment     |
| Monitoring screenshot   | Completed locally            |
| README documentation    | Completed                    |
| Security implementation | Completed                    |
| Scaling strategy        | Documented                   |
| Local deployment test   | Completed                    |

---

## Troubleshooting Notes

### Validate Docker Compose

```bash
docker compose config
```

### Check Container Status

```bash
docker compose ps
```

### Check Nginx Logs

```bash
docker compose logs --tail=100 nginx
```

### Check Prometheus Logs

```bash
docker compose logs --tail=100 prometheus
```

### Validate Prometheus Config

```bash
docker run --rm \
  --entrypoint=promtool \
  -v "$PWD/monitoring/prometheus/prometheus.yml:/etc/prometheus/prometheus.yml:ro" \
  prom/prometheus:latest \
  check config /etc/prometheus/prometheus.yml
```

### Rebuild Frontend

```bash
docker compose build --no-cache frontend
docker compose up -d --force-recreate frontend nginx
```

---

## Future Improvements

Planned improvements:

* Add GitHub Actions CI/CD pipeline
* Deploy to AWS EC2
* Add HTTPS using Let's Encrypt
* Add Terraform infrastructure provisioning
* Add automated PostgreSQL backup script
* Add Grafana dashboard JSON provisioning
* Add backend `/metrics` endpoint
* Add alerting with Prometheus Alertmanager
* Add centralized logging with Loki
* Migrate deployment to AWS ECS or Kubernetes

---

## Author

**Ade Rahmat Taufik**

GitHub:

```text
https://github.com/adhelia2027-koboy
```

LinkedIn:

```text
https://www.linkedin.com/in/ade-rahmat-taufik-989b6126a
```

---

## License

This project is created for learning, portfolio, and final project submission purposes.
