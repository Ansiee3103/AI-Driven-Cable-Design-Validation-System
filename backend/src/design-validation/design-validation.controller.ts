import { Controller, Post, Body } from '@nestjs/common';
import { DesignValidationService } from './design-validation.service';

@Controller('design')
export class DesignValidationController {
    constructor(private readonly validationService: DesignValidationService) { }

    @Post('validate')
    async validateDesign(@Body() body: { id?: string; text?: string; json?: any }) {
        return this.validationService.validate(body);
    }
}
