// third-party
import bcrypt from 'bcryptjs';

// projects-imports
import { conflict, notFound, unauthorized } from '../lib/errors';
import { signSessionToken } from '../lib/jwt';
import { userRepository } from '../repositories/user.repository';
import type { ChangePasswordInput, LoginInput, RegisterInput } from '../validators/auth.validator';

const SALT_ROUNDS = 12;

export const authService = {
  async login(input: LoginInput) {
    const user = await userRepository.findByEmail(input.email);
    if (!user) {
      throw unauthorized('Invalid email or password.');
    }

    if (user.status !== 'Active') {
      throw unauthorized('This account is currently inactive.');
    }

    const passwordMatches = await bcrypt.compare(input.password, user.passwordHash);
    if (!passwordMatches) {
      throw unauthorized('Invalid email or password.');
    }

    const token = signSessionToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    };
  },

  async register(input: RegisterInput) {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw conflict('An account with that email already exists.');
    }

    const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);
    const user = await userRepository.create({
      name: input.name,
      email: input.email,
      passwordHash,
    });

    return { user };
  },

  async getCurrentUser(userId: string) {
    const user = await userRepository.findPublicById(userId);
    if (!user) {
      throw unauthorized('Session user no longer exists.');
    }

    return user;
  },

  async changePassword(userId: string, input: ChangePasswordInput) {
    const user = await userRepository.findWithPasswordById(userId);
    if (!user) {
      throw notFound('User not found.');
    }

    const matches = await bcrypt.compare(input.currentPassword, user.passwordHash);
    if (!matches) {
      throw unauthorized('Current password is incorrect.');
    }

    const passwordHash = await bcrypt.hash(input.newPassword, SALT_ROUNDS);
    await userRepository.updatePassword(userId, passwordHash);
  },
};
