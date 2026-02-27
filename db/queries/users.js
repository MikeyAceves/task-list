import db from "#db/client";

export const createUser = async ({ userUsername, userPassword }) => {
  try {
    const {
      rows: [newlyCreatedUser],
    } = await db.query(
      `
      INSERT INTO users (username, password)
      VALUES ($1, $2)
      RETURNING *;
    `,
      [userUsername, userPassword],
    );

    return newlyCreatedUser;
  } catch (err) {
    console.log(`ERROR CREATING USER:`, err);
    throw Error(err.message);
  }
};
