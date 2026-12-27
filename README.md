# Docker & Kubernetes: The Practical Guide — практичні завдання

Код практичних завдань курсу «Docker & Kubernetes: The Practical Guide» (Udemy)
з предмету «Інфраструктура програмного забезпечення Web застосувань».

Звіт із поясненнями, виводом термінала та знімками екрана:
**https://elenakpi.github.io/docker-kubernetes-report/**
(репозиторій звіту — [docker-kubernetes-report](https://github.com/ElenaKPI/docker-kubernetes-report)).

## Структура

| Тека | Розділ курсу | Що всередині |
| --- | --- | --- |
| `section-01-getting-started` | 1. Getting Started | Перший застосунок NodeJS у контейнері |
| `section-02-images-containers` | 2. Docker Images & Containers | Застосунки NodeJS і Python, завдання «Time to Practice» |
| `section-03-volumes` | 3. Managing Data & Working with Volumes | Застосунок для відгуків: томи, bind mount, ENV, ARG |
| `section-04-networking` | 4. Networking | API «Улюблене»: контейнер → інтернет, хост, інший контейнер |
| `section-05-multi-container` | 5. Building Multi-Container Applications | MongoDB + бекенд NodeJS + фронтенд React |
| `section-06-compose` | 6. Docker Compose | `docker-compose.yaml` для застосунку з розділу 5 |
| `section-07-utility-containers` | 7. Utility Containers | Службовий контейнер для `npm` |
| `section-08-laravel` | 8. Laravel & PHP | nginx + php-fpm + MySQL + Composer / Artisan / npm |
| `section-09-deployment` | 9. Deploying Docker Containers | Продакшен-образи, багатоетапне збирання |
| `section-12-kubernetes-core` | 12. Kubernetes in Action | Deployment і Service: імперативно та декларативно |
| `section-13-kubernetes-volumes` | 13. Managing Data & Volumes with Kubernetes | emptyDir, hostPath, PV / PVC, ConfigMap |
| `section-14-kubernetes-networking` | 14. Kubernetes Networking | Три API + фронтенд зі зворотним проксі |
| `section-15-kubernetes-deployment` | 15. Kubernetes — Deployment | Users / Auth / Tasks + MongoDB у кластері, довідкові маніфести для AWS EFS |

Розділи 10, 11 і 16 — теоретичні, коду в них немає.

## Середовище

- macOS (Apple Silicon), Docker Engine у [Colima](https://github.com/abiosoft/colima), Docker Compose
- Kubernetes: `minikube` (драйвер `docker`), `kubectl`

Образи розділів 12–15 передаються в кластер командою `minikube image load ІМ'Я:ТЕГ`.
Образи розділів 2 і 9 опубліковано на Docker Hub: [hub.docker.com/u/olenakpi41](https://hub.docker.com/u/olenakpi41).
