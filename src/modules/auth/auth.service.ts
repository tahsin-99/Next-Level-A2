import { pool } from "../../db/db";
import AppError from "../../utils/appError";
import { jwtHelpers } from "../../utils/jwtHelpers";
import { passwordHelpers } from "../../utils/passwordHelpers";
import { IUser } from "./auth.interface";

const signupIntoDB = async (payload: IUser) => {
  try {
    const { name, email, password, role } = payload;

    const hashPassword = await passwordHelpers.hashPassword(password);

    const result = await pool.query(
      `INSERT INTO users(name,email,password,role)
       VALUES($1,$2,$3,COALESCE($4,'attendee'))
       RETURNING *`,
      [name, email, hashPassword, role],
    );

    delete result.rows[0].password;

    return result.rows[0];

  } catch (error: any) {
    if (error.code === "23505") {
      throw new AppError(409, "Email already exists");
    }

    throw error;
  }
};

const login = async (email: string, password: string) => {
  const isUserExist = await pool.query(
    `SELECT * FROM users WHERE email=$1`,
    [email],
  );

  const user = isUserExist.rows[0];

  if (
    !user ||
    !(await passwordHelpers.compareHash(password, user.password))
  ) {
    throw new AppError(401, "Invalid email or password");
  }

  const token = jwtHelpers.generateToken({
    id: user.id,
    role: user.role,
  });

  delete user.password;
  delete user.created_at;
  delete user.updated_at;

  return {
    token,
    user,
  };
};
export const authService = {
  signupIntoDB,
  login,
};
