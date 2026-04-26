import { auth } from '@/auth';
import { analyticsEvents } from '@/lib/analytics/events';
import { AI_MODEL } from '@/lib/ai/model';
import { PROMPT } from '@/lib/ai/prompts';
import { trackServerEvent } from '@/lib/analytics/server';
import { errorHandler, getMostRecentUserMessage } from '@/lib/utils';
import { createIdGenerator, streamText } from 'ai';

export const maxDuration = 50;

export async function POST(req: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return new Response('Unauthorized', {
        status: 401,
      });
    }

    const { messages } = await req.json();

    const userMessage = getMostRecentUserMessage(messages);

    if (!userMessage) {
      return new Response('No user message found', {
        status: 404,
      });
    }

    await trackServerEvent({
      name: analyticsEvents.featureSubmitted,
      userId: session.user.id,
      source: 'server',
      path: '/text-generator',
      metadata: {
        promptLength: userMessage.parts
          ?.map((part) => ('text' in part ? part.text.length : 0))
          .reduce((acc, value) => acc + value, 0),
      },
    });

    const result = streamText({
      model: AI_MODEL,
      system: PROMPT,
      messages,
      experimental_generateMessageId: createIdGenerator({
        prefix: 'msgs',
      }),
    });

    return result.toDataStreamResponse({
      getErrorMessage:
        process.env.NODE_ENV === 'development' ? errorHandler : undefined,
    });
  } catch (error) {
    console.log(error);
    return new Response(
      error instanceof Error ? error.message : 'Unable to generate text.',
      {
        status: 500,
      }
    );
  }
}
