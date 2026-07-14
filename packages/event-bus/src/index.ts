import type { PlatformEvent } from "@hospitalos/types";

export type EventHandler<TEvent extends PlatformEvent = PlatformEvent> = (
  event: TEvent
) => Promise<void> | void;

export type Unsubscribe = () => void;

export interface EventBus<TEvent extends PlatformEvent = PlatformEvent> {
  publish(event: TEvent): Promise<void>;
  subscribe<TType extends TEvent["type"]>(
    type: TType,
    handler: EventHandler<Extract<TEvent, { readonly type: TType }>>
  ): Unsubscribe;
}

export class InMemoryEventBus<TEvent extends PlatformEvent = PlatformEvent>
  implements EventBus<TEvent>
{
  private readonly handlers = new Map<string, Set<EventHandler<TEvent>>>();

  async publish(event: TEvent): Promise<void> {
    const handlers = this.handlers.get(event.type);

    if (!handlers) {
      return;
    }

    await Promise.all([...handlers].map(async (handler) => handler(event)));
  }

  subscribe<TType extends TEvent["type"]>(
    type: TType,
    handler: EventHandler<Extract<TEvent, { readonly type: TType }>>
  ): Unsubscribe {
    const existingHandlers = this.handlers.get(type) ?? new Set<EventHandler<TEvent>>();

    existingHandlers.add(handler as EventHandler<TEvent>);
    this.handlers.set(type, existingHandlers);

    return () => {
      existingHandlers.delete(handler as EventHandler<TEvent>);
    };
  }
}

