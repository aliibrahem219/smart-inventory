import { NestFactory } from '@nestjs/core';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { AppModule } from './app.module';
import { User } from './users/user.entity';
import { UserType } from './utils/enums';

async function seed() {
    const password = process.env.ADMIN_PASSWORD;
    if (!password) throw new Error('ADMIN_PASSWORD is missing');

    const app = await NestFactory.createApplicationContext(AppModule);
    try {
        const repo = app.get<Repository<User>>(getRepositoryToken(User));
        const email = 'admin@example.com';

        if (await repo.findOneBy({ email })) {
            console.log('Admin already exists');
            return;
        }

        await repo.save(
            repo.create({
                email,
                name: 'Admin',
                role: UserType.ADMIN,
                password: await bcrypt.hash(password, 10),
            }),
        );
        console.log(`Admin created: ${email}`);
    } finally {
        await app.close();
    }
}

seed().catch((error) => {
    console.error(error);
    process.exit(1);
});