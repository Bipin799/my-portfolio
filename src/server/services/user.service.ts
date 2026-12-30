// projects-imports
import { userRepository } from '../repositories/user.repository';

export const userService = {
  async listUsers() {
    return userRepository.findAll();
  },
};
