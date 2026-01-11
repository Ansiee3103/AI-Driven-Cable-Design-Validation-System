import { Module } from '@nestjs/common';
import { DesignValidationController } from './design-validation.controller';
import { DesignValidationService } from './design-validation.service';
import { AiIntegrationService } from './ai-integration.service';

@Module({
    controllers: [DesignValidationController],
    providers: [DesignValidationService, AiIntegrationService],
})
export class DesignValidationModule { }
