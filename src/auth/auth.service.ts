import { UsersService } from "src/users/users.service";


export class AuthService{

    constructor(
        private readonly userService : UsersService,
    ) {}
}