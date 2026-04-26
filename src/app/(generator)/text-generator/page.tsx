'use client';

import GeneratorInput from '@/components/generator/generator-input';
import { RenderMessage } from '@/components/generator/render-message';
import { GradientBlob } from '@/components/gradient-blob';
import { trackClientEvent } from '@/lib/analytics/client';
import { analyticsEvents } from '@/lib/analytics/events';
import { coreFeature } from '@/modules/core-feature/config';
import { useChat } from '@ai-sdk/react';
import { createIdGenerator } from 'ai';
import { useState } from 'react';

export default function Page() {
  const [isThinking, setIsThinking] = useState(false);

  const chatHandler = useChat({
    generateId: createIdGenerator({ prefix: 'msgc' }),
    sendExtraMessageFields: true,
    onResponse: () => {
      setIsThinking(false);
      void trackClientEvent({
        name: analyticsEvents.featureCompleted,
        metadata: {
          featureKey: coreFeature.key,
        },
        path: coreFeature.route,
      });
    },
  });

  return (
    <div className="contents">
      <RenderMessage useChat={chatHandler} isThinking={isThinking} />

      <div className="px-5 md:px-12">
        <form
          onSubmit={(e) => {
            setIsThinking(true);
            void trackClientEvent({
              name: analyticsEvents.featureSubmitted,
              metadata: {
                featureKey: coreFeature.key,
              },
              path: coreFeature.route,
            });
            chatHandler.handleSubmit(e);
          }}
        >
          <GeneratorInput
            value={chatHandler.input}
            onChange={chatHandler.handleInputChange}
          />
        </form>

        <GradientBlob />
      </div>
    </div>
  );
}
