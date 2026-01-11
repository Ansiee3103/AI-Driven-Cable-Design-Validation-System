import { Injectable, NotFoundException } from '@nestjs/common';
import { AiIntegrationService } from './ai-integration.service';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class DesignValidationService {
    constructor(private readonly aiService: AiIntegrationService) { }

    async validate(input: {
        scenario?: number; id?: string; text?: string; json?: any
    }): Promise<any> {
        let designData = '';

        if (input.scenario) {
            const scenarios = [
                "IEC 60502-1, 0.6/1 kV, Cu, Class 2, 10 mm², PVC, insulation 1.0 mm",
                "IEC 60502-1 cable, 16 sqmm Cu Class 2, PVC insulation 0.9 mm",
                "IEC 60502-1, 0.6/1 kV, Cu, Class 2, 10 mm², PVC, insulation 0.5 mm",
                "10 sqmm copper cable with PVC insulation"
            ];
            designData = scenarios[input.scenario - 1];
        } else if (input.json) {
            designData = JSON.stringify(input.json, null, 2);
        } else if (input.text) {
            designData = input.text;
        }

        const templatePath = path.join(__dirname, 'prompt.template.txt');
        const template = fs.readFileSync(templatePath, 'utf8');
        const prompt = template.replace('{{INPUT_DATA}}', designData);

        return this.aiService.generateValidation(prompt);
    }
}
