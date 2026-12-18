 Що треба зробити:
  1. У модулі сховища (там, де зараз зберігаються користувачі для POST /users) додай хелпер updateUser(id, data). Він знаходить користувача за id, оновлює name та email і повертає оновлений об'єкт, або null/undefined, якщо такого користувача немає.
  2. Додай маршрут PUT /users/:id:
     - Валідація: name та email обов'язкові, і обидва мають бути непорожніми рядками. Якщо хоч одного немає, повертай 400 з коротким повідомленням про помилку.
     - Валідацію роби ДО пошуку користувача, тобто тіло без потрібних полів дає 400 навіть для id, якого не існує.
     - Якщо користувача не знайдено, повертай 404.
     - Якщо все добре, повертай 200 і оновленого користувача в тілі (id, name, email).
  3. Зверни увагу на типи: req.params.id завжди рядок, а id у сховищі може бути числом. Порівнюй їх коректно.
  4. Не змінюй id користувача під час оновлення і не додавай у нього поля, яких немає в моделі.
  5. Не чіпай існуючу логіку POST /users та інших маршрутів.
  6. Переконайся, що server.js експортує app і не запускає app.listen() під час require з тестів (наприклад, через перевірку require.main === module).

  Тести:


  test("PUT /users/:id updates an existing user", async () => {
    const created = await request(app)
      .post("/users")
      .send({ name: "Grace Hopper", email: "grace@example.com" });

    const res = await request(app)
      .put(`/users/${created.body.id}`)
      .send({ name: "Grace M. Hopper", email: "grace.hopper@example.com" });

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.name, "Grace M. Hopper");
    assert.strictEqual(res.body.email, "grace.hopper@example.com");
  });

  test("PUT /users/:id returns 404 for a user that does not exist", async () => {
    const res = await request(app)
      .put("/users/9999")
      .send({ name: "Nobody", email: "nobody@example.com" });

    assert.strictEqual(res.status, 404);
  });

  test("PUT /users/:id with a missing field returns 400", async () => {
    const res = await request(app).put("/users/1").send({ name: "Only a name" });

    assert.strictEqual(res.status, 400);
  });


  Обрав модель Sonnet, найоптимальніша модель для вирішення цього завдання 

  Створив лише один коміт, бо він стосується одного вирішення 

  Так все нормально, тести проходять вдало