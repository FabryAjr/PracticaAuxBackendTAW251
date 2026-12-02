"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const nestjs_api_reference_1 = require("@scalar/nestjs-api-reference");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Sistema de Gestión de Cine')
        .setDescription('API REST de la práctica TAW-251')
        .setVersion('1.0.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('openapi', app, document);
    app.use('/docs', (0, nestjs_api_reference_1.apiReference)({
        content: document,
        theme: 'purple',
        layout: 'modern',
        darkMode: true,
    }));
    const port = Number(process.env.PORT || 3000);
    await app.listen(port);
    console.log(`API disponible en http://localhost:${port}`);
    console.log(`Scalar disponible en http://localhost:${port}/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map