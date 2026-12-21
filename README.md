![CI](https://github.com/mfaisalrayhan/portfolio-cicd-demo/actions/workflows/ci.yml/badge.svg)

# portfolio-cicd-demo

API sederhana untuk portofolio DevOps (Hari 1: app + Docker).

Alur CI: setiap push ke `main` → jalankan test → build image Docker → push ke GHCR.

## Endpoint

| URL | Keterangan |
|-----|------------|
| `GET /health` | Cek server hidup → `{"status":"ok"}` |
| `GET /api/hello` | Contoh respons JSON |

## Prasyarat

- Node.js 20+
- Docker

## Menjalankan di laptop (tanpa Docker)

```bash
npm install
npm test
npm start
```

Lalu buka atau curl:

```bash
curl http://localhost:3000/health
```

## Menjalankan dengan Docker

```bash
docker build -t portfolio-api .
docker run --rm -p 3000:3000 portfolio-api
```

Di terminal lain:

```bash
curl http://localhost:3000/health
```

## Status proyek

- [x] Hari 1: API + unit test + Docker
- [x] Hari 2: GitHub Actions (CI)
- [ ] Hari 3: Deploy otomatis

## Skill yang dipakai

Docker, Node.js, Git, (nanti) GitHub Actions
