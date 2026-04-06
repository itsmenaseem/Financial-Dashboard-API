# Expense Tracker API

This is my backend project for expense and income tracking.
I have used Node.js, Express, TypeScript, MongoDB, and JWT based authentication.
I made this project to practice backend architecture, authentication, and clean module based structure.

## Features
- User registration/login
- JWT authentication
- Role based authorization (admin, analyst, viewer)
- Create, update, delete, and view records
- Search records by type/category/date
- Dashboard APIs for summary, category wise totals, recent activity, and monthly trend

## Tech Stack
- Node.js
- Express.js
- TypeScript
- MongoDB + Mongoose
- express-validator
- bcryptjs
- jsonwebtoken
- date-fns

## Project Structure
```text
src/
   app.ts
   index.ts
   configs/
      db.config.ts
      jwt.config.ts
      port.config.ts
   errors/
      bad-request.error.ts
      custom.error.ts
      forbidden.error.ts
      not-found.error.ts
      request-validation.error.ts
      unautorized.error.ts
   middlewares/
      auth.middleware.ts
      error.middleware.ts
      request-validaton.middleware.ts
      require-role.midddleware.ts
   modules/
      dashboard/
         dashboard.controller.ts
         dashboard.repository.ts
         dashboard.route.ts
         dashboard.service.ts
      records/
         record.controller.ts
         record.model.ts
         record.repository.ts
         record.route.ts
         record.service.ts
      users/
         user.controller.ts
         user.model.ts
         user.repository.ts
         user.route.ts
         user.service.ts
   seeds/
      admin.seed.ts
   types/
      create-record-input.type.ts
      create-user-input.type.ts
      expense-category.type.ts
      income-category.type.ts
      role.type.ts
      search-filter.type.ts
      status.type.ts
      transaction.type.ts
      update-record-input.type.ts
      update-user-input.ts
   utils/
      date.util.ts
   wrappers/
      db.wrapper.ts
```

## Setup
1. Install dependencies
```bash
npm install
```

2. Create .env file in root
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

3. Run development server
```bash
npm run dev
```

## Seed Admin
To create admin user, run:

```bash
npm run adminSeed:dev
npm run adminSeed:prod
```

## API Base Groups
- /users
- /records
- /dashboards

## Note
- For protected routes, pass token in Authorization header:
   Bearer <your_token>
- Validation and custom error handling is already added.
- Date input is in DD-MM-YYYY format and parsed through utility function.

## Future Improvements
- Add proper automated tests
- Add refresh token flow
- Improve dashboard filters and analytics

This project is mainly for learning and backend practice.
