import { UsersService } from "src/users/users.service";


export class AdminService{

    constructor(
        private readonly userService : UsersService
    ) {}

    
}