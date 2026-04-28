# Consulta OS — Sistema Operativo Interno

Prototipo de la **Propuesta 1: Consulta OS**, plataforma de gestión interna para Consulta Group.

## Secciones

| Sección | Descripción |
|---------|-------------|
| Dashboard | KPIs ejecutivos, gráficas, alertas y actividad reciente |
| Proyectos | Tabla de 9 proyectos activos con filtros por unidad |
| Kanban PMO | Tablero drag-and-drop con 5 columnas (Scrum adaptado) |
| Estructura Matricial | Organigrama interactivo + Matriz RACI |
| Knowledge Core | 9 documentos metodológicos del grupo |
| Metodologías | Flujo de 7 pasos del proceso Consulta |
| OKRs | 4 objetivos Q2 con resultados clave y progreso |
| Equipo | 12 colaboradores con perfil y carga de trabajo |
| Incentivos | Esquema de compensación + hoja de ruta |

## Deploy en Railway

```bash
# 1. Subir a GitHub
git init && git add . && git commit -m "feat: Consulta OS"
git remote add origin https://github.com/TU_USUARIO/consulta-os.git
git push -u origin main

# 2. En railway.app → New Project → Deploy from GitHub
# 3. Settings → Networking → Generate Domain
```

## Local

```bash
npm install && npm start
# Abre http://localhost:3000
```

---
*Consulta Group · Prototipo Propuesta 1 · Abril 2026*
