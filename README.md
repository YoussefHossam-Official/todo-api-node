  # To-Do List API (Node.js + Express + MongoDB)

  **AR (Arabic)**

  REST API بسيط لإدارة المهام (To-Do) باستخدام **Node.js/Express** و **MongoDB (Mongoose)**.

  ## المزايا
  - إنشاء/عرض/تعديل/حذف المهام (CRUD)
  - فلترة وبحث بسيط (query `q` + `completed` + `priority`)
  - Toggle لحالة الإتمام
  - هيكلة نظيفة (MVC) + Middlewares للأخطاء
  - جاهز للنشر ويدعم متغيرات البيئة

 
  ## المسارات (Endpoints)
  - `POST   /api/tasks`  إنشاء مهمة
  - `GET    /api/tasks`  عرض المهام (يدعم `?q=&completed=&priority=&page=&limit=`)
  - `GET    /api/tasks/:id`  عرض مهمة واحدة
  - `PATCH  /api/tasks/:id`  تعديل مهمة
  - `DELETE /api/tasks/:id`  حذف مهمة
  - `PATCH  /api/tasks/:id/toggle`  قلب حالة الإتمام

  ## أمثلة طلبات (cURL)
  إنشاء مهمة:
  ```bash
  curl -X POST http://localhost:4000/api/tasks \
-H "Content-Type: application/json" \
-d '{"title":"Buy milk","description":"2L","priority":"medium"}'
  ```

  البحث في المهام المكتملة ذات أولوية عالية:
  ```bash
  curl "http://localhost:4000/api/tasks?completed=true&priority=high&q=milk"
  ```

  قلب حالة الإتمام:
  ```bash
  curl -X PATCH http://localhost:4000/api/tasks/{TASK_ID}/toggle
  ```

  ## English (Short)
  Simple To-Do REST API using **Node.js/Express** + **MongoDB**.

  ### Run
  ```bash
  cp .env.example .env
  npm i
  npm run dev
  ```

  ### Routes
  See the list above. Supports search/filter/pagination and a toggle endpoint.

  ---
  **License:** MIT
