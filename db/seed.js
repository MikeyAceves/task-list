import db from "#db/client";

import { createTask } from "#db/queries/tasks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const jack = await createUser({
    userUsername: `jack`,
    userPassword: `jack123`,
  });

  const jacksFirstTask = await createTask({
    title: `run`,
    done: false,
    user_id: jack.id,
  });

  const jacksSecondTask = await createTask({
    title: `gym`,
    done: true,
    user_id: jack.id,
  });

  const jacksThirdTask = await createTask({
    title: `cooking`,
    done: false,
    user_id: jack.id,
  });
}
