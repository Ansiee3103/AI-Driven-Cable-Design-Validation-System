import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AiIntegrationService {
  private readonly logger = new Logger(AiIntegrationService.name);
  private readonly ollamaUrl = 'http://127.0.0.1:11434/api/generate';
  private readonly model = 'llama3.2:3b';

  async generateValidation(prompt: string): Promise<any> {
    try {
      this.logger.log(`Sending request to Ollama with model ${this.model}`);
      const response = await axios.post(this.ollamaUrl, {
        model: this.model,
        prompt: prompt,
        stream: false,
        format: 'json',
      });

      if (response.data && response.data.response) {
        try {
          let cleanResponse = response.data.response.trim();
          // Remove markdown code blocks if present
          if (cleanResponse.startsWith('```json')) {
            cleanResponse = cleanResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '');
          } else if (cleanResponse.startsWith('```')) {
            cleanResponse = cleanResponse.replace(/^```\s*/, '').replace(/\s*```$/, '');
          }

          return JSON.parse(cleanResponse);
        } catch (parseError) {
          this.logger.error('Failed to parse JSON response from AI', parseError.stack);
          this.logger.debug('Raw response:', response.data.response);
          throw new Error('AI returned invalid JSON');
        }
      }
      throw new Error('Empty response from AI');
    } catch (error) {
      this.logger.error(`Error communicating with Ollama: ${error.message}`);
      throw error;
    }
  }
}
