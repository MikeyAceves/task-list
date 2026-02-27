import db from "#db/client";

export const createTask = async ({ title, done, user_id }) => {
  try {
    const {
      rows: [newlyCreatedTask],
    } = await db.query(
      `
      INSERT INTO tasks (title, done, user_id)
      VALUES ($1, $2, $3)
      RETURNING *;
    `,
      [title, done, user_id],
    );

    return newlyCreatedTask;
  } catch (err) {
    console.log(`ERROR CREATING USER:`, err);
  }
};
