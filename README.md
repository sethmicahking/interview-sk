# Interview Task

See [TASK.md](./TASK.md) for the task description and setup instructions.

## 🎯 System Overview

This mocked application allows educators to create courses and exams, while students can take exams and receive AI-powered feedback on their answers.
### Features

- **User Management**: Role-based access (Educators & Students)
- **Course Management**: Create and manage courses with multiple exams
- **AI Evaluation**: Automatic scoring and feedback using AI
- **Answer Review**: Students see their answers, educators see all submissions

### Tech Stack

- **Backend**: Hono + oRPC + Kysely + PostgreSQL
- **Frontend**: Next.js 15 + Supabase Auth + shadcn/ui
- **Database**: PostgreSQL


### Project Structure

```
├── apps/
│   ├── api/          # Backend API (Hono + oRPC)
│   └── web/          # Frontend (Next.js)
├── packages/
│   └── ui/           # Shared UI components
├── supabase/
│   ├── migrations/   # Database schema
│   ├── seed-users.js # Auth user creation
│   └── config.toml   # Supabase configuration
├── package.json      # Root package.json
├── biome.json        # Root biome configuration
├── .env.example      # Environment variables example
├── TASK.md           # Task description
└── README.md
```
