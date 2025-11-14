import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DescarteModule } from './descarte/descarte.module';
import { RegistroModule } from './registro/registro.module';


@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb+srv://mateuscomh893_db_user:Q0iHZxelI8ngeKGn@webmobile.qh19zsj.mongodb.net/webmobile'
    ),
    DescarteModule,
    RegistroModule,
  ],
})
export class AppModule {}
