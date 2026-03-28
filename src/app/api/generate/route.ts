import { createDeepSeek } from '@ai-sdk/deepseek';
import { generateText } from 'ai';
import { NextRequest } from 'next/server';

function getDeepSeekClient() {
  return createDeepSeek({ apiKey: process.env.DEEPSEEK_API_KEY ?? '' });
}

export async function POST(req: NextRequest) {
  const { policy_type, policy_number, claimant_name, date, time, location, description, damages, estimated_amount, witnesses, first_report, first_responder, documents } = await req.json();

  const client = getDeepSeekClient();
  const model = client('deepseek-chat');

  const { text } = await generateText({
    model,
    prompt: `Generate a professional insurance claim narrative for the following incident:

- Policy Type: ${policy_type}
- Policy Number: ${policy_number}
- Claimant Name: ${claimant_name}
- Date of Incident: ${date}
- Time of Incident: ${time}
- Location of Incident: ${location}
- Description of Incident: ${description}
- Damages/Injuries Sustained: ${damages}
- Estimated Loss Amount: ${estimated_amount}
- Witnesses: ${witnesses}
- First Report Filed: ${first_report}
- First Responder: ${first_responder}
- Supporting Documentation: ${documents}

Requirements:
- Write in formal, objective third-person language
- Chronological narrative structure
- Include all relevant facts without speculation
- Reference supporting documentation
- Include cause and origin analysis where relevant
- 400-700 words
- End with claim amount summary
- Format as clean professional markdown`,
  });

  return Response.json({ result: text });
}
